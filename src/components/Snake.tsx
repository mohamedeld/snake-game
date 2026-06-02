import React, { Fragment } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Coordinate } from "../types/types";
import { Colors } from "../styles/colors";

type Snake = {
  snake: Coordinate[];
};
const Snake = ({ snake }: Snake) => {
  return (
    <Fragment>
      {snake?.map((segment, idx) => {
        const segmentStyle = {
          left: segment.x * 10,
          top: segment.y * 10,
        };
        return <View key={idx} style={[styles.snake, segmentStyle]} />;
      })}
    </Fragment>
  );
};

export default Snake;

const styles = StyleSheet.create({
  snake: {
    width: 15,
    height: 15,
    backgroundColor: Colors.primary,
    position: "absolute",
    borderRadius: 7,
  },
});
