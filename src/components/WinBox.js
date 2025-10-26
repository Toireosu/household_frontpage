import React from 'react';
import styles from "./WinBox.module.css";

export default function WinBox(content) {
    return <div style={content.style} className={styles.WinBox}>
            { content.title && 
                <div className={styles.WinBoxTitle}>
                    {content.title}
                </div>
            }
            <div className={styles.WinBoxInner}>
                {content.children}
            </div>
    </div>
}