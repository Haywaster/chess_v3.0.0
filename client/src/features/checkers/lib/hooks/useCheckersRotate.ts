import { useCheckersStore } from 'features/checkers'
import { useRotate } from 'shared/store'

/**
 * Определяет ориентацию доски. При включённом автоповороте (hasRotateMode) доска
 * развёрнута на 180° во время хода чёрных. При выключенном автоповороте
 * ориентация зависит от цвета игрока.
 * @returns `true`, если доску нужно повернуть на 180°.
 */
export const useCheckersRotate = (): boolean => {
  const stepColor = useCheckersStore(state => state.stepColor)
  const userColor = useCheckersStore(state => state.userColor)
  const hasRotateMode = useRotate()

  return hasRotateMode ? stepColor === 'black' : userColor === 'black'
}
