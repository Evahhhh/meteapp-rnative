import 'dotenv/config';

export default {
  expo: {
    name: "MeteApp",
    slug: "meteapp",
    version: "1.0.0",
    extra: {
      openWeatherApiKey: process.env.OPENWEATHER_API_KEY,
    },
  },
};
