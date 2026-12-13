import { useState } from "react";
import Page from "../components/Page";
import "./ProceduralContentGenerator.css";

interface FormParams {
  rooms: number;
  seed: number;
  octaves: number;
  persistence: number;
  lacunarity: number;
  seaLevel: number;
}

const sliders: {
  key: keyof FormParams;
  label: string;
  min: number;
  max: number;
  step: number;
  digits: number;
}[] = [
  { key: "rooms", label: "Zoom", min: 0, max: 100, step: 1, digits: 0 },
  { key: "seed", label: "Seed", min: 0, max: 10000, step: 1, digits: 0 },
  { key: "octaves", label: "Octaves", min: 1, max: 12, step: 1, digits: 0 },
  { key: "persistence", label: "Persistence", min: 0, max: 1, step: 0.01, digits: 2 },
  { key: "lacunarity", label: "Lacunarity", min: 1, max: 4, step: 0.1, digits: 1 },
  { key: "seaLevel", label: "Sea level", min: -1, max: 1, step: 0.01, digits: 2 },
];

const ProceduralContent: React.FC = () => {
  const [form, setForm] = useState<FormParams>({
    rooms: 50,
    seed: 0,
    octaves: 6,
    persistence: 0.5,
    lacunarity: 2.0,
    seaLevel: 0.0,
  });

  const [submitted, setSubmitted] = useState<FormParams>(form);

  const backend =
    import.meta.env.VITE_BACKEND_CONTENT_URL ?? "http://localhost:3000";

  const imageUrl =
    `${backend}/generateterrain` +
    `?rooms=${submitted.rooms}` +
    `&seed=${submitted.seed}` +
    `&octaves=${submitted.octaves}` +
    `&persistence=${submitted.persistence}` +
    `&lacunarity=${submitted.lacunarity}` +
    `&sea_level=${submitted.seaLevel}`;

  function handleChange<K extends keyof FormParams>(key: K, value: number) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(form);
  }

  return (
    <Page title="Perlin Noise Generator" column="64rem">
      <div className="column noise">
        <form className="noise-form" onSubmit={handleSubmit}>
          <h1>Procedural Content</h1>
          {sliders.map(({ key, label, min, max, step, digits }) => (
            <label key={key} className="slider">
              <span>{label}</span>
              <output>{form[key].toFixed(digits)}</output>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={form[key]}
                onChange={(e) => handleChange(key, +e.target.value)}
              />
            </label>
          ))}
          <button type="submit" className="action">
            Generate
          </button>
        </form>

        <img src={imageUrl} alt="Generated terrain map" className="noise-map" />
      </div>
    </Page>
  );
};

export default ProceduralContent;
