/**
 * PlaceholderImage - SVG põhine placeholder pilt
 * 
 * Kasutatakse siis, kui raamatul puudub pilt või pilt ei lae.
 * Joonistab SVG-ga lihtsa placeholderi, mis ei sõltu välistest teenustest.
 * 
 * @param {Object} props
 * @param {string} props.title - raamatu pealkiri (kasutatakse esitähe kuvamiseks)
 * @param {number} props.width - placeholderi laius (vaikimisi 128)
 * @param {number} props.height - placeholderi kõrgus (vaikimisi 180)
 */
const PlaceholderImage = ({ title, width = 128, height = 180 }) => {
  const backgroundColor = "#e9ecef";
  const textColor = "#6c757d";
  const displayText = title ? title.charAt(0).toUpperCase() : "?";

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ backgroundColor, display: 'block' }}
    >
      <rect width={width} height={height} fill={backgroundColor} />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill={textColor}
        fontSize={width * 0.4}
        fontFamily="Arial, sans-serif"
      >
        {displayText}
      </text>
      <text
        x="50%"
        y="70%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill={textColor}
        fontSize="12"
        fontFamily="Arial, sans-serif"
      >
        No Cover
      </text>
    </svg>
  );
};

export default PlaceholderImage;