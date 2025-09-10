/**
 * @format
 * @flow
 */

import React, { Component } from 'react';
import { Provider } from 'react-redux';
import configureStore from './App/store/configureStore.js';
import MyApp from './App/App';
import Firebase from 'react-native-firebase';

//Define an error handler to upload thet stack to crashlytics
const defaultHandler = global.ErrorUtils.getGlobalHandler()
const crashlytics = Firebase.crashlytics()

global.ErrorUtils.setGlobalHandler((...args) => {
  const error = args[0] || 'Unknown'

  if (error instanceof Error) {
    crashlytics.setStringValue('stack', `${error.stack}`)
    crashlytics.setStringValue('message', `${error.message}`)
    crashlytics.recordError(0, `RN Fatal: ${error.message}`)
    crashlytics.log(error.message);
  } else {
    crashlytics.recordError(0, `RN Fatal: ${error}`)
    crashlytics.log(error);
  }

  defaultHandler.apply(this, args);
});

const store = configureStore();

type Props = {};
export default class App extends Component<Props> {

  render() {
    return (
      <Provider store={store}>
        <MyApp />
      </Provider>
    );
  }
}
