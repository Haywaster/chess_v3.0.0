import { type FC, memo } from 'react'
import styled from 'styled-components'

import { CheckersBoard, useCheckersRotate } from 'features/checkers'
import { useRotate } from 'shared/store'

import { HorizontalOrder } from '../HorizontalOrder'
import { VerticalOrder } from '../VerticalOrder'

const MainBoard = styled.div`
  display: grid;
  grid-template: repeat(2, min-content) / repeat(2, min-content);
  justify-content: center;
`

interface IBoardWrapperProps {
  className?: string
  $isRotate?: boolean
  $withAnimation?: boolean
}

const BoardWrapper = styled.div<IBoardWrapperProps>`
  display: grid;
  transform: scale(1, -1);
  grid-template: repeat(8, 1fr) / repeat(8, 1fr);
  width: 500px;
  height: 500px;
  border: 5px solid var(--border-color);
  rotate: ${p => (p.$isRotate ? '-180deg' : '0deg')};
  transition: ${p => (p.$withAnimation ? 'rotate 1s ease' : 'none')};
`

interface IProps {
  className?: string
}

export const Board: FC<IProps> = memo(({ className }) => {
  const isRotate = useCheckersRotate()
  const rotate = useRotate()

  return (
    <MainBoard>
      <VerticalOrder isRotate={isRotate} />
      <BoardWrapper
        $isRotate={isRotate}
        $withAnimation={rotate}
        className={className}
      >
        <CheckersBoard />
      </BoardWrapper>
      <HorizontalOrder isRotate={isRotate} />
    </MainBoard>
  )
})
