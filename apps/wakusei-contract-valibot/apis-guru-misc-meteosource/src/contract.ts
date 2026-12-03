import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AirQualityPointDataSchema,
  FindPlacesModelSchema,
  LanguageSchema,
  PointPointDataSchema,
  TimeMachineTimeMachineSchema,
  UnitsSchema,
} from './components'

export const contract = {
  getAirQuality: oc
    .route({
      method: 'GET',
      path: '/air_quality',
      tags: ['Point weather'],
      summary: 'Returns air quality data for a single point (geographic name or GPS)',
      description:
        '## Air quality forecast for a single location\n\n### Location specification\nThe location of the weather data is the only parameter that is required and must be specified. There are two ways to do this:\n1. Specify the GPS coordinates of the location using the parameters `lat` and `lon`.\n2. **OR** specify the name of the place using the parameter `place_id`. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).\n\n### Notes\n* **For a detailed description of variables, please consult ⚠️ <a href="https://www.meteosource.com/documentation#description_aq" target="_blank">description of variables</a> ⚠️ in Documentation or `Schema` of the response (link next to Example value in the Responses section below).**\n* Do **not** make any assumptions about the number and ordering of the variables. New variables and sections may be introduced in the future. Always check the data are present before you try to use them.\n* The response contains an `Expires` header, which defines the point at which the API response will not change for the same request. We highly recommend using this to avoid unnecessary requests and **increase the performance of your app**.\n* Meteosource API supports HTTP compression. To enable it, simply add an `Accept-Encoding: gzip` header to your request.\n* When daylight saving time starts, one hourly record will be missing (typically `2:00:00 AM`). When daylight saving time ends, the hourly forecast will contain two records with duplicate times (typically `2:00:00 AM`).\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        place_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
            ),
          ),
        ),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(AirQualityPointDataSchema),
  getFindPlaces: oc
    .route({
      method: 'GET',
      path: '/find_places',
      tags: ['Location endpoints'],
      summary: 'Search for places. Complete words required.',
      description:
        '## Search for places\n\nYou can use this endpoint to obtain `place_id` of the location you want, to be used in `point` endpoint.\nThe response also contains detailed information about the location, such as coordinates, timezone and the country the place belongs to.\n\nUnlike the `/find_place_prefix` endpoint, complete words are required here. You can search for cities,\nmountains, lakes, countries, ZIP codes, etc. The response can contain multiple places, sorted by relevance.\nYou can then identify the one you want by coordinates, country, or the administrative area.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        text: v.pipe(v.string(), v.description('Place name or ZIP code')),
        language: v.optional(
          v.pipe(
            v.optional(LanguageSchema, 'en'),
            v.description(
              'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(v.array(FindPlacesModelSchema)),
  getFindPlacesPrefix: oc
    .route({
      method: 'GET',
      path: '/find_places_prefix',
      tags: ['Location endpoints'],
      summary: 'Prefix search for places. Useful for autocomplete forms.',
      description:
        '## Search for places by prefix\n\nYou can use this endpoint to obtain `place_id` of the location you want, to be used in `point` endpoint. The response also contains detailed information about the location, such as coordinates, timezone and the country the place belongs to.\n\nUnlike the `/find_places` endpoint, you should only specify the prefix of the place you are looking for. This is particularly useful for autocomplete forms. You can search for cities, mountains, lakes, countries, ZIP codes, etc. The response can contain multiple places, sorted by relevance. You can then identify the one you want by coordinates, country, or the administrative area.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        text: v.pipe(v.string(), v.description('Place name or ZIP code')),
        language: v.optional(
          v.pipe(
            v.optional(LanguageSchema, 'en'),
            v.description(
              'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(v.array(FindPlacesModelSchema)),
  getMap: oc
    .route({
      method: 'GET',
      path: '/map',
      tags: ['Weather maps'],
      summary: 'Returns PNG weather map for given area and variable',
      description:
        '## PNG weather forecast maps for given area and variable\n\n### Area specification\nThere are two ways to specify geographical area you need for your map:\n1. Specify `X` and `Y` coordinates and zoom level `Z` of desired tile in <a href="https://www.maptiler.com/google-maps-coordinates-tile-bounds-projection/" rel="nofollow" target="_blank">Google Maps Tile notation</a>.\n2. Specify latitude and longitude bounds of the area you want to cover.\n\n### Notes\n* The resulting PNG maps are **always** in <a href="https://epsg.io/3857" rel="nofollow" target="_blank">Google Mercator projection (EPSG:3857)</a>.\n* As Meteosource only covers areas between latitudes 80° and -80°, you can only request maps within these bounds, when specifying the latitude and longitude boundaries. When specifying the area using Google Maps Tile notation, the regions outside our supported latitudes will be fully transparent.\n* The finest resolution is not available for maps covering very large regions. The resulting map will be automatically downscaled in this case, to guarantee high-speed responses.\n* Weather maps are only supported for forecasts, not for archive data.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        tile_x: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The X coordinate of Google Maps tile'),
          ),
        ),
        tile_y: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The Y coordinate of Google Maps tile'),
          ),
        ),
        tile_zoom: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('The zoom level of Google Maps tile'),
          ),
        ),
        min_lat: v.optional(
          v.pipe(
            v.string(),
            v.description('Minimal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2\n'),
          ),
        ),
        min_lon: v.optional(
          v.pipe(
            v.string(),
            v.description('Minimal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n'),
          ),
        ),
        max_lat: v.optional(
          v.pipe(
            v.string(),
            v.description('Maximal latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.2.\n'),
          ),
        ),
        max_lon: v.optional(
          v.pipe(
            v.string(),
            v.description('Maximal longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.2\n'),
          ),
        ),
        variable: v.pipe(
          v.string(),
          v.description(
            'Name of the variable for your map. Available values are:\n\n* `temperature`: Temperature 2 metres above ground\n* `feels_like_temperature`: Feels like temperature\n* `clouds`: Percentage of sky covered by clouds\n* `precipitation`: Total precipitation amount accumulated since last hour\n* `wind_speed`: Wind speed 10 metres above the ground\n* `wind_gust`: Wind gust speed\n* `pressure`: Atmospheric pressure at mean sea level\n* `humidity`: Relative humidity\n* `wave_height`: Wave height\n* `wave_period`: Wave period\n* `sea_temperature`: Sea temperature (available only for +-24 hours)\n* `air_quality`: Air quality index\n* `ozone_surface`: Ozone at surface level\n* `ozone_total`: Total column ozone\n* `no2`: Nitrogen dioxide at surface level\n* `pm2.5`: Particulate matter d < 2.5 µm (PM2.5)\n',
          ),
        ),
        datetime: v.pipe(
          v.string(),
          v.description(
            'There are two ways to specify date and time for your map:\n\n1. Datetime in `YYYY-MM-DDTHH:MM` format and `UTC` timezone, e.g. `2021-08-24T12:00`\n2. Offset from current time in `[+-]<minutes|hours|days>` format, e.g. `+10minutes`, `-2hours` or `+1days`\n',
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    ),
  getNearestPlace: oc
    .route({
      method: 'GET',
      path: '/nearest_place',
      tags: ['Location endpoints'],
      summary: 'Returns the nearest named location for a given GPS coordinates.',
      description:
        '## Search for nearest place by coordinates\n\nYou can use this endpoint to find the nearest place from given coordinates.\n\n*Note: If you specify coordinates of a secluded place (e.g. middle of the ocean), the nearest point can be very far from the coordinates.*\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        lat: v.pipe(
          v.string(),
          v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
        ),
        lon: v.pipe(
          v.string(),
          v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
        ),
        language: v.optional(
          v.pipe(
            v.optional(LanguageSchema, 'en'),
            v.description(
              'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(FindPlacesModelSchema),
  getPoint: oc
    .route({
      method: 'GET',
      path: '/point',
      tags: ['Point weather'],
      summary: 'Returns weather data for a single point (geographic name or GPS)',
      description:
        '## Current weather and forecast for single location\n\n### Location specification\nThe location of the weather data is the only parameter that is required and must be specified. There are two ways to do this:\n1. Specify the GPS coordinates of the location using the parameters `lat` and `lon`.\n2. **OR** specify the name of the place using the parameter `place_id`. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).\n\n*Note: For mountains, it is usually better to specify the `place_id` rather than the `lat` and `lon`. When you use `place_id`, you are guaranteed to receive forecasts for the precise elevation of the peak. When you specify the coordinates, the elevation can be less precise.*\n\n### Sections\nThe endpoint can return multiple sections of data. To obtain the best performance, we advise only requesting the sections you actually need. The available sections are as follows:\n\n* Current weather situation\n* Hourly forecast (for 24/48/96/168 hours, depending on the tier)\n* Daily forecast (for 7/10/30 days, depending on the tier)\n* Minutely precipitation forecast (for 60 minutes in the following hour, only for higher tiers)\n* Weather alerts (only for higher tiers)\n\nBy default, only the current and hourly sections are returned. The division into daily parts (morning, afternoon and evening) is only available for the first 7 days of the forecast. For details regarding available parameters, see the parameter description below.\n\n### Notes\n* **For a detailed description of variables (e.g. icons), please consult ⚠️ <a href="https://www.meteosource.com/documentation#description" target="_blank">description of variables</a> ⚠️ in Documentation or `Schema` of the response (link next to Example value in the Responses section below).**\n* Variables can be instantaneous, averaged, or accumulated over certain time. For example, `precipitation` forecast provides the precipitation accumulated until the next hour (data with timestamp as `12:00:00` is rain accumulated from `12:00:00` to `13:00:00`).\n* Do **not** make any assumptions about the number and ordering of the variables. New variables and sections may be introduced in the future. Always check the data are present before you try to use them.\n* The response contains an `Expires` header, which defines the point at which the API response will not change for the same request. We highly recommend using this to avoid unnecessary requests and **increase the performance of your app**.\n* Meteosource API supports HTTP compression. To enable it, simply add an `Accept-Encoding: gzip` header to your request.\n* When daylight saving time starts, one hourly record will be missing (typically `2:00:00 AM`). When daylight saving time ends, the hourly forecast will contain two records with duplicate times (typically `2:00:00 AM`).\n* The detailed description of weather alerts is only available in English. The alert category is translated into selected language.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        place_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
            ),
          ),
        ),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
          ),
        ),
        sections: v.optional(
          v.pipe(
            v.optional(v.string(), 'current,hourly'),
            v.description(
              'Sections to be included in the response. You can specify more section by separating the values with a comma. The available values are:\n\n* ``current``: Current weather situation\n* ``daily``: Forecasts for each whole day, without the daily parts\n* ``daily-parts``: Forecasts for each whole day, morning, afternoon and evening\n    * Important: forecast for the morning, afternoon and evening is available only for the first\n      7 days in the forecast\n* ``hourly``: Forecasts with hourly resolution\n* ``minutely``: Precipitation forecast with 1 minute resolution\n* ``alerts``: The weather alerts\n* ``all``: All sections\n',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timezone to be used for the date fields. If not specified, local timezone of the forecast location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            ),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.optional(LanguageSchema, 'en'),
            v.description(
              'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
            ),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.optional(UnitsSchema, 'auto'),
            v.description(
              'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(PointPointDataSchema),
  getTimeMachine: oc
    .route({
      method: 'GET',
      path: '/time_machine',
      tags: ['Time machine - historical weather'],
      summary: 'Returns weather data for a single location and given day in the past',
      description:
        '## Actual weather data for a single location and day in the past\n\nThe output contains actual weather data for each day up to 8 years in the past, and long-term statistics of selected weather variables aggregated over 40 years.\n\n### Location specification\nThe location of the weather data must be specified. There are two ways to do this:\n1. Specify the GPS coordinates of the location using the parameters `lat` and `lon`.\n2. **OR** specify the name of the place using the parameter `place_id`. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).\n\n*Note: For mountains, it is usually better to specify the `place_id` rather than the `lat` and `lon`. When you use `place_id`, you are guaranteed to receive data for the precise elevation of the peak. When you specify the coordinates, the elevation can be less precise.*\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        place_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of a place. To obtain the `place_id` for the location you want, please use endpoints `/find_places_prefix` (search by prefix) or `/find_places` (search by full name).',
            ),
          ),
        ),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.description('Latitude in format 12N, 12.3N, 12.3, or 13S, 13.2S, -13.4'),
          ),
        ),
        lon: v.optional(
          v.pipe(
            v.string(),
            v.description('Longitude in format 12E, 12.3E, 12.3, or 13W, 13.2W, -13.4'),
          ),
        ),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The UTC day of the data in the past. Specify in `YYYY-MM-DD` format, e.g. `2021-08-24`.\n',
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timezone to be used for the date fields. If not specified, local timezone of the location will be used.\nThe format is according to the tzinfo database, so values like `Europe/Prague` or `UTC` can be used.\nAlternatively you may use the value ``auto`` in which case the local timezone of the location is used.\nThe full list of valid timezone strings can be found [here](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List).\n',
            ),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.optional(UnitsSchema, 'auto'),
            v.description(
              'Unit system to be used. The available values are:\n\n* `auto`: Select the system automatically, based on the forecast location.\n* `metric`: Metric (SI) units (`°C`, `mm/h`, `m/s`, `cm`, `km`, `hPa`).\n* `us`: Imperial units (`°F`, `in/h`, `mph`, `in`, `mi`, `Hg`).\n* `uk`: Same as ``metric``, except that visibility is in `miles` and wind speeds are in `mph`.\n* `ca`: Same as ``metric``, except that wind speeds are in `km/h` and pressure is in `kPa`.\n',
            ),
          ),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            ),
          ),
        ),
      }),
    )
    .output(TimeMachineTimeMachineSchema),
}
