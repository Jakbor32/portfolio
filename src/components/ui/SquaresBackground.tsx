const lines = (angle: number) =>
  `linear-gradient(${angle}deg, #888 1px, transparent 1px)`

export function Squares() {
  return (
    <div
      className="mask-fade h-full w-full"
      style={{
        backgroundImage: `${lines(180)}, ${lines(90)}`,
        backgroundSize: '40px 40px',
      }}
    />
  )
}
