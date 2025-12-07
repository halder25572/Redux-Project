

const logger = (state) => (next) => (action) => {
    console.group(action.type)
    console.info("Prv State", state.getState());
    console.log(action);
    const result = next(action);
    console.info("Next State ", state.getState());
    console.groupEnd();
    return result;
};

export default logger;