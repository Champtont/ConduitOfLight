// src/components/ContactForm/ContactForm.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateField, submitStart, submitSuccess } from '../../store/slices/contactSlice';
import Button from '../Button/Button';
import styles from './ContactForm.module.css';

const ContactForm = () => {
  const dispatch = useDispatch();
  const { form, submitting, submitted } = useSelector((state) => state.contact);

  const handleChange = (e) => {
    dispatch(updateField({ field: e.target.id, value: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitStart());
    // Simulate async submission
    setTimeout(() => dispatch(submitSuccess()), 1000);
  };

  return (
    <div className={styles.contactSection} id="commission">
      <h2 className={`${styles.contactTitle} eroded-text`}>
        Commission{'\n'}A Work
      </h2>

      {submitted ? (
        <div className={styles.successMessage}>
          <p>Request transmitted. I'll be in touch.</p>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.inputGroup}>
            <input
              type="text"
              id="name"
              className={styles.input}
              placeholder=" "
              value={form.name}
              onChange={handleChange}
              required
            />
            <label htmlFor="name" className={styles.label}>
              Identity
            </label>
          </div>

          <div className={styles.inputGroup}>
            <input
              type="email"
              id="email"
              className={styles.input}
              placeholder=" "
              value={form.email}
              onChange={handleChange}
              required
            />
            <label htmlFor="email" className={styles.label}>
              Transmission Vector
            </label>
          </div>

          <div className={styles.inputGroup}>
            <textarea
              id="vision"
              className={`${styles.input} ${styles.textarea}`}
              rows={4}
              placeholder=" "
              value={form.vision}
              onChange={handleChange}
              required
            />
            <label htmlFor="vision" className={styles.label}>
              Describe Your Vision (Subject, Scale, Feeling)
            </label>
          </div>

          <Button type="submit" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
            {submitting ? 'Transmitting...' : 'Send Request'}
          </Button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
