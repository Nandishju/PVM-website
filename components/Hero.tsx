
import GerkinsImage from '../images/gherkins.jpeg'
export default function Hero() {
  return (
    <section
      className="relative  py-20 bg-cover bg-center"
      style={{
        backgroundImage: `url(${GerkinsImage.src})`,
      }}
    >
      {/* Overlay for transparency */}
      <div className="absolute inset-0 bg-white/60"></div>

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-brandBrown">
          Fresh Indian Produce, Exported with Care
        </h1>
        <p className="mt-4 text-gray-700">
          We source directly from farms and deliver export-grade vegetables with
          robust QA and reliable logistics.
        </p>
      </div>
    </section>
  );
}
