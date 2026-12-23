import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '59344989-ebbc1ba3bd6069507bd29df47';

 axios.get( url: BASE_URL, config: {
      params: {
        key: API_KEY,
        q: 'cat',
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
}
