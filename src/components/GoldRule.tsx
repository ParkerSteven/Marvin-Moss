const GoldRule = ({ wide = false, className = "" }: { wide?: boolean; className?: string }) => (
  <div className={`${wide ? "gold-rule-wide" : "gold-rule"} ${className}`} />
);

export default GoldRule;
