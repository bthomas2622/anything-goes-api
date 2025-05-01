// uses data from https://simplemaps.com/data/us-cities
import citydata from '../models/uscities.json' with { type: 'json' };

const cities_controller = (state_id) => {
  return citydata.filter(city => city.state_id === state_id).map(city => city.city);
}

export default cities_controller;