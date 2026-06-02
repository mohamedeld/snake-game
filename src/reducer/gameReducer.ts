import { Coordinate, Direction } from "../types/types";
import { checkEatsFood } from "../utils/checkEatsFood";
import { checkGameOver } from "../utils/checkGameOver";
import {
  FOOD_INITIAL_POSITION,
  GAME_BOUNDS,
  SCORE_INCREMENT,
  SNAKE_INITIAL_POSITION,
} from "../utils/constants";
import { randomFoodPosition } from "../utils/randomFoodPosition";

interface GameState {
  direction: Direction;
  snake: Coordinate[];
  food: Coordinate;
  isGameOver: boolean;
  isPaused: boolean;
  score: number;
}

export const initialState: GameState = {
  direction: Direction.Right,
  snake: SNAKE_INITIAL_POSITION,
  food: FOOD_INITIAL_POSITION,
  isGameOver: false,
  isPaused: false,
  score: 0,
};
type Action =
  | { type: "SET_DIRECTION"; payload: Direction }
  | { type: "MOVE_SNAKE" }
  | { type: "RELOAD" }
  | { type: "TOGGLE_PAUSE" };

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "SET_DIRECTION":
      return { ...state, direction: action.payload };

    case "TOGGLE_PAUSE":
      return { ...state, isPaused: !state.isPaused };

    case "RELOAD":
      return initialState;

    case "MOVE_SNAKE": {
      const snakeHead = state.snake[0];
      const newHead = { ...snakeHead };

      // move direction
      switch (state.direction) {
        case Direction.Up:
          newHead.y -= 1;
          break;
        case Direction.Down:
          newHead.y += 1;
          break;
        case Direction.Left:
          newHead.x -= 1;
          break;
        case Direction.Right:
          newHead.x += 1;
          break;
      }

      // game over check
      if (checkGameOver(newHead, GAME_BOUNDS)) {
        return { ...state, isGameOver: true };
      }

      // food check
      if (checkEatsFood(newHead, state.food, 1)) {
        return {
          ...state,
          snake: [newHead, ...state.snake],
          food: randomFoodPosition(GAME_BOUNDS.xMax, GAME_BOUNDS.yMax),
          score: state.score + SCORE_INCREMENT,
        };
      }

      // normal move
      return {
        ...state,
        snake: [newHead, ...state.snake.slice(0, -1)],
      };
    }

    default:
      return state;
  }
}
