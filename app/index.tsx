import { Redirect, SplashScreen } from "expo-router";
import React from "react";
import "./global.css";

SplashScreen.preventAutoHideAsync();

const index = () => {
  return (
    //Va directo a productos
    //<Redirect href="/(stack)/home"></Redirect>
    <Redirect href="/tabs"></Redirect>
  );
};

export default index;
