import base_styles from "./WinBox.module.css";
import styles from "./WinButton.module.css";

export default function WinButton(content) {
    return <button className={`${styles.WinButton} ${base_styles.WinBox}`}>
        {content.children}
    </button>
}