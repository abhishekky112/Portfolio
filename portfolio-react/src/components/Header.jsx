import useTyping from "../hooks/useTyping";
import { roles } from "../data";

export default function Header() {
  const role = useTyping(roles);

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white py-8 rounded-t-2xl text-center">
      {/* Profile photo: object-top keeps the head visible */}
      <img
        src="/images/profile.jpg"
        alt="Abhishekkumar Yadav"
        className="w-40 h-40 md:w-44 md:h-44 rounded-full object-cover object-top border-4 border-white shadow-lg mx-auto mb-4"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />

      <h1 className="text-4xl font-bold">Abhishekkumar Yadav</h1>

      <p className="text-lg mt-2">
        I am a <span className="text-yellow-300 font-bold">{role}</span>
        <span className="animate-pulse">|</span>
      </p>

      <p className="mt-2 px-2">
        📍 Vashi Navi Mumbai-400703, India | 📧 abhishekky1058@gmail.com | 📞 +91 7977186659
      </p>

      <div className="mt-5 flex justify-center gap-3 flex-wrap">
        <a
          href="https://github.com/abhishekky112"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-info"
        >
          💻 GitHub
        </a>

        <a
          href="https://linkedin.com/in/abhishekkumar-yadav15082004"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-success"
        >
          💼 LinkedIn
        </a>

        {/* View resume: opens in a new tab */}
        <a
          href="/images/Abhishek_Yadav_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-warning"
        >
          📄 View Resume
        </a>

        {/* Download resume: saves the file */}
        <a
          href="/images/Abhishek_Yadav_Resume.pdf"
          download="Abhishek_Yadav_Resume.pdf"
          className="btn btn-primary"
        >
          ⬇ Download Resume
        </a>
      </div>
    </header>
  );
}