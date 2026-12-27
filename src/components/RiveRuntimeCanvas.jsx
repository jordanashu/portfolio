import { useEffect } from 'react';
import { useRive } from '@rive-app/react-canvas';

export default function RiveRuntimeCanvas({
  src,
  stateMachine = 'State Machine 1',
  pointerRef,
  isHovered,
}) {
  const { RiveComponent, rive } = useRive({
    src,
    stateMachines: stateMachine,
    autoplay: true,
  });

  useEffect(() => {
    if (!rive) return;
    const inputs = rive.stateMachineInputs(stateMachine) || [];
    const hoveredInput = inputs.find((input) => input.name === 'Hovered');
    if (hoveredInput) hoveredInput.value = Boolean(isHovered);
  }, [rive, stateMachine, isHovered]);

  useEffect(() => {
    if (!rive) return;
    const inputs = rive.stateMachineInputs(stateMachine) || [];
    const lookX = inputs.find((input) => input.name === 'LookX');
    const lookY = inputs.find((input) => input.name === 'LookY');
    if (!lookX && !lookY) return;

    let raf = 0;
    const sync = () => {
      if (lookX) lookX.value = (pointerRef.current.x + 1) * 50;
      if (lookY) lookY.value = (pointerRef.current.y + 1) * 50;
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [rive, stateMachine, pointerRef]);

  return <RiveComponent className="w-full h-full" />;
}
