package io.github.paperbennibot.set;

import android.app.Activity;
import android.content.Context;
import android.text.Editable;
import android.text.InputFilter;
import android.text.InputType;
import android.text.TextWatcher;
import android.view.View;
import android.view.ViewGroup;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.widget.EditText;
import android.widget.FrameLayout;

import java.nio.charset.StandardCharsets;

/**
 * NativeActivity has no InputConnection, so the system keyboard cannot type into it
 * directly. This bridge attaches a tiny hidden EditText to the activity's decor view,
 * focuses it to open the real IME, and streams UTF-8 text changes back to Blood's
 * focused field. Blood still draws and owns the field; this only supplies the Android
 * editor connection.
 */
public final class ImeBridge {
    private static EditText editor;
    private static boolean seeding = false;

    private ImeBridge() {
    }

    private static native void nativeText(byte[] utf8);

    static {
        try {
            System.loadLibrary("set");
        } catch (Throwable ignored) {
        }
    }

    private static void ensureEditor(Context context) {
        if (editor != null) {
            return;
        }
        EditText edit = new EditText(context);
        edit.setSingleLine(true);
        edit.setFilters(new InputFilter[] { new InputFilter.LengthFilter(12) });
        edit.setInputType(InputType.TYPE_CLASS_TEXT
                | InputType.TYPE_TEXT_VARIATION_PERSON_NAME
                | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS
                | InputType.TYPE_TEXT_FLAG_CAP_WORDS);
        edit.setImeOptions(EditorInfo.IME_ACTION_DONE
                | EditorInfo.IME_FLAG_NO_EXTRACT_UI
                | EditorInfo.IME_FLAG_NO_FULLSCREEN);
        edit.setAlpha(0.01f);
        edit.setBackground(null);
        edit.setCursorVisible(false);
        edit.setFocusable(true);
        edit.setFocusableInTouchMode(true);
        edit.setImportantForAutofill(View.IMPORTANT_FOR_AUTOFILL_NO);
        edit.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {
            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
            }

            @Override
            public void afterTextChanged(Editable s) {
                if (seeding) {
                    return;
                }
                try {
                    nativeText(s.toString().getBytes(StandardCharsets.UTF_8));
                } catch (Throwable ignored) {
                }
            }
        });
        editor = edit;
    }

    /** Show the IME seeded with the currently focused field's UTF-8 text. */
    public static void show(Context context, byte[] initialBytes) {
        try {
            if (!(context instanceof Activity)) {
                return;
            }
            ensureEditor(context);
            Activity activity = (Activity) context;
            ViewGroup root = (ViewGroup) activity.getWindow().getDecorView();
            if (editor.getParent() == null) {
                editor.setLayoutParams(new FrameLayout.LayoutParams(1, 1));
                root.addView(editor);
            }
            String text = initialBytes == null
                    ? ""
                    : new String(initialBytes, StandardCharsets.UTF_8);
            seeding = true;
            try {
                if (!text.contentEquals(editor.getText())) {
                    editor.setText(text);
                    editor.setSelection(editor.getText().length());
                }
            } finally {
                seeding = false;
            }
            editor.setVisibility(View.VISIBLE);
            editor.requestFocus();
            InputMethodManager imm =
                    (InputMethodManager) activity.getSystemService(Context.INPUT_METHOD_SERVICE);
            if (imm != null) {
                imm.restartInput(editor);
                imm.showSoftInput(editor, InputMethodManager.SHOW_IMPLICIT);
            }
        } catch (Throwable ignored) {
        }
    }

    /** Hide the IME and release the hidden editor's focus. */
    public static void hide(Context context) {
        try {
            if (!(context instanceof Activity)) {
                return;
            }
            Activity activity = (Activity) context;
            InputMethodManager imm =
                    (InputMethodManager) activity.getSystemService(Context.INPUT_METHOD_SERVICE);
            if (imm != null) {
                imm.hideSoftInputFromWindow(
                        activity.getWindow().getDecorView().getWindowToken(), 0);
            }
            if (editor != null) {
                editor.clearFocus();
                editor.setVisibility(View.GONE);
            }
        } catch (Throwable ignored) {
        }
    }
}
