import { useState } from 'react';
import { Button } from './Button';

const COUNTRIES = ['Казахстан', 'Германия', 'США', 'Великобритания'];
const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React'];

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  age: '',
  country: '',
  gender: '',
  skills: [],
  about: '',
};

function validateForm(values) {
  const nextErrors = {};

  if (!values.name.trim()) {
    nextErrors.name = 'Введите имя';
  }

  if (!values.email.trim()) {
    nextErrors.email = 'Введите email';
  } else if (!values.email.includes('@')) {
    nextErrors.email = 'Некорректный формат email';
  }

  if (values.password.length < 6) {
    nextErrors.password = 'Пароль должен содержать минимум 6 символов';
  }

  const ageNumber = Number(values.age);
  if (!values.age || Number.isNaN(ageNumber) || ageNumber < 18) {
    nextErrors.age = 'Возраст должен быть не меньше 18';
  }

  if (!values.country) {
    nextErrors.country = 'Выберите страну';
  }

  if (!values.gender) {
    nextErrors.gender = 'Выберите пол';
  }

  if (values.skills.length === 0) {
    nextErrors.skills = 'Выберите хотя бы один навык';
  }

  return nextErrors;
}

export function RegisterForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });

    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const handleSkillChange = (skill) => {
    setFormData((prev) => {
      const exists = prev.skills.includes(skill);
      const nextSkills = exists
        ? prev.skills.filter((item) => item !== skill)
        : [...prev.skills, skill];

      return { ...prev, skills: nextSkills };
    });

    setErrors((prev) => {
      if (!prev.skills) return prev;
      const copy = { ...prev };
      delete copy.skills;
      return copy;
    });
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
    setIsSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
      return;
    }

    setErrors({});
    setSubmittedData({
      ...formData,
      age: Number(formData.age),
      skills: [...formData.skills],
    });
    setIsSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 560 }}>
      <form
        onSubmit={handleSubmit}
        noValidate
        style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
      >
        <div>
          <label htmlFor="reg-name">Имя</label>
          <input
            id="reg-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          />
          {errors.name && <small style={{ color: '#dc2626' }}>{errors.name}</small>}
        </div>

        <div>
          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          />
          {errors.email && <small style={{ color: '#dc2626' }}>{errors.email}</small>}
        </div>

        <div>
          <label htmlFor="reg-password">Пароль</label>
          <input
            id="reg-password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          />
          {errors.password && <small style={{ color: '#dc2626' }}>{errors.password}</small>}
        </div>

        <div>
          <label htmlFor="reg-age">Возраст</label>
          <input
            id="reg-age"
            name="age"
            type="number"
            value={formData.age}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          />
          {errors.age && <small style={{ color: '#dc2626' }}>{errors.age}</small>}
        </div>

        <div>
          <label htmlFor="reg-country">Страна</label>
          <select
            id="reg-country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          >
            <option value="">Выберите страну</option>
            {COUNTRIES.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && <small style={{ color: '#dc2626' }}>{errors.country}</small>}
        </div>

        <fieldset style={{ border: '1px solid #8885', borderRadius: 8, padding: 12 }}>
          <legend>Пол</legend>
          {['Мужской', 'Женский'].map((option) => (
            <label key={option} style={{ marginRight: 16 }}>
              <input
                type="radio"
                name="gender"
                value={option}
                checked={formData.gender === option}
                onChange={handleChange}
              />{' '}
              {option}
            </label>
          ))}
          {errors.gender && (
            <div>
              <small style={{ color: '#dc2626' }}>{errors.gender}</small>
            </div>
          )}
        </fieldset>

        <fieldset style={{ border: '1px solid #8885', borderRadius: 8, padding: 12 }}>
          <legend>Навыки</legend>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {SKILLS.map((skill) => (
              <label key={skill}>
                <input
                  type="checkbox"
                  checked={formData.skills.includes(skill)}
                  onChange={() => handleSkillChange(skill)}
                />{' '}
                {skill}
              </label>
            ))}
          </div>
          {errors.skills && (
            <div>
              <small style={{ color: '#dc2626' }}>{errors.skills}</small>
            </div>
          )}
        </fieldset>

        <div>
          <label htmlFor="reg-about">О себе</label>
          <textarea
            id="reg-about"
            name="about"
            rows={4}
            value={formData.about}
            onChange={handleChange}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
          />
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Button text="Отправить" variant="primary" />
          <Button text="Сбросить" variant="outline" onClick={handleReset} />
        </div>
      </form>

      {isSubmitted && (
        <div
          style={{
            marginTop: 20,
            padding: 14,
            borderRadius: 10,
            border: '1px solid #16a34a',
          }}
        >
          <p>
            <strong>Форма успешно отправлена</strong>
          </p>
        </div>
      )}

      {submittedData && (
        <div className="cf-card" style={{ marginTop: 14 }}>
          <h3>Данные пользователя</h3>
          <p>Имя: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Возраст: {submittedData.age}</p>
          <p>Страна: {submittedData.country}</p>
          <p>Пол: {submittedData.gender}</p>
          <p>Навыки: {submittedData.skills.join(', ')}</p>
          <p>О себе: {submittedData.about || 'Не указано'}</p>
          <Button text="Очистить форму" variant="outline" onClick={handleReset} />
        </div>
      )}
    </div>
  );
}