use wasm_bindgen::prelude::*;

/// Computes normalized scroll progress in [0.0, 1.0].
pub fn scroll_progress_ratio(scroll_y: f64, doc_height: f64, viewport_height: f64) -> f64 {
    if !scroll_y.is_finite() || !doc_height.is_finite() || !viewport_height.is_finite() {
        return 0.0;
    }
    let max_scroll = (doc_height - viewport_height).max(0.0);
    if max_scroll <= 0.0 {
        return 0.0;
    }
    (scroll_y / max_scroll).clamp(0.0, 1.0)
}

#[wasm_bindgen]
pub fn compute_scroll_progress(scroll_y: f64, doc_height: f64, viewport_height: f64) -> f64 {
    scroll_progress_ratio(scroll_y, doc_height, viewport_height)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_scroll_progress_bounds() {
        assert_eq!(scroll_progress_ratio(0.0, 2000.0, 1000.0), 0.0);
        assert_eq!(scroll_progress_ratio(500.0, 2000.0, 1000.0), 0.5);
        assert_eq!(scroll_progress_ratio(1000.0, 2000.0, 1000.0), 1.0);
        assert_eq!(scroll_progress_ratio(1500.0, 2000.0, 1000.0), 1.0);
        assert_eq!(scroll_progress_ratio(-50.0, 2000.0, 1000.0), 0.0);
    }

    #[test]
    fn test_scroll_progress_non_scrollable() {
        assert_eq!(scroll_progress_ratio(0.0, 800.0, 1000.0), 0.0);
        assert_eq!(scroll_progress_ratio(0.0, 1000.0, 1000.0), 0.0);
    }
}
