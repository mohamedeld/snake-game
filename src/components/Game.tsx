import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../styles/colors";
import { PanGestureHandler } from "react-native-gesture-handler";
import { Direction, GestureEventType } from "../types/types";
import { useEffect, useReducer, useState } from "react";
import { MOVE_INTERVAL } from "../utils/constants";
import Snake from "./Snake";
import Food from "./Food";

import Header from "./Header";
import Score from "./Score";
import { initialState, reducer } from "../reducer/gameReducer";

const Game = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { direction, snake, food, isGameOver, isPaused, score } = state;

  useEffect(() => {
    if (!isGameOver && !isPaused) {
      const interval = setInterval(() => {
        dispatch({ type: "MOVE_SNAKE" });
      }, MOVE_INTERVAL);

      return () => clearInterval(interval);
    }
  }, [isGameOver, isPaused]);

  const handleGesture = (e: GestureEventType) => {
    const { translationX, translationY } = e.nativeEvent;

    if (Math.abs(translationX) > Math.abs(translationY)) {
      if (translationX > 0) {
        dispatch({
          type: "SET_DIRECTION",
          payload: Direction.Right,
        });
      } else {
        dispatch({
          type: "SET_DIRECTION",
          payload: Direction.Left,
        });
      }
    } else {
      if (translationY > 0) {
        dispatch({
          type: "SET_DIRECTION",
          payload: Direction.Down,
        });
      } else {
        dispatch({
          type: "SET_DIRECTION",
          payload: Direction.Up,
        });
      }
    }
  };

  const reloadGame = () => {
    dispatch({ type: "RELOAD" });
  };

  const pauseGame = () => {
    dispatch({ type: "TOGGLE_PAUSE" });
  };

  return (
    <PanGestureHandler onGestureEvent={handleGesture}>
      <SafeAreaView style={styles.container}>
        <Header
          reloadGame={reloadGame}
          pauseGame={pauseGame}
          isPaused={isPaused}
        >
          <Score score={score} />
        </Header>
        <View style={styles.boundaries}>
          <Snake snake={snake} />
          <Food x={food?.x} y={food?.y} />
        </View>
      </SafeAreaView>
    </PanGestureHandler>
  );
};

export default Game;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flex: 1,
  },
  boundaries: {
    flex: 1,
    borderColor: Colors.primary,
    borderWidth: 12,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: Colors.background,
  },
});
