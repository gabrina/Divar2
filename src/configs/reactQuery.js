const defaultOptions = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 60 * 1000, //60seconds
      refetchOnMount: false,
    },
  },
};

export default defaultOptions;
