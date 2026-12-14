interface Props {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export default function CountUp({ value, prefix = '', suffix = '', decimals = 0 }: Props) {
  return (
    <span aria-label={`${prefix}${value.toLocaleString('en-US')}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
        {suffix}
      </span>
    </span>
  );
}
