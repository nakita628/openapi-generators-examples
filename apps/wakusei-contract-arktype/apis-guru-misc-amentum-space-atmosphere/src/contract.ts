import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getJb2008: oc
    .route({
      method: 'GET',
      path: '/jb2008',
      tags: ['jb2008'],
      summary: 'Compute atmospheric density and temperatures\n',
      description: 'under given conditions.\n',
      successDescription: 'Successful atmospheric density calculation',
    })
    .input(
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        day: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        altitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        geodetic_latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        geodetic_longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        utc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'at_alt_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'exospheric_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }),
      }),
    ),
  getNrlmsise00: oc
    .route({
      method: 'GET',
      path: '/nrlmsise00',
      tags: ['nrlmsise00'],
      summary: 'Compute atmospheric composition, density, and temperatures\n',
      description: 'at specified conditions.\n',
      successDescription: 'Successful atmospheric density calculation',
    })
    .input(
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        day: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        altitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        geodetic_latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        geodetic_longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        utc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'f107a?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'f107?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ap?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'Ar_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'H_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'He_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'N2_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'N_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'O2_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'O_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'anomalous_O_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'ap?': type({ 'value?': 'number' }),
        'at_alt_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'exospheric_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'f107?': type({ 'units?': 'string', 'value?': 'number' }),
        'f107a?': type({ 'units?': 'string', 'value?': 'number' }),
        'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }),
      }),
    ),
  getWamIpe: oc
    .route({
      method: 'GET',
      path: '/wam-ipe',
      tags: ['wam-ipe'],
      summary: 'Forecast winds, ion and molecular densities, and temperatures in the atmosphere\n',
      description:
        'at a given position and time on 42-48 hour forecast horizon (10 minute resolution). NOTE: latitudes outside the interval (-90,90) are clipped to the endpoints; longitudes outside (0,360) are wrapped.   \n',
      successDescription: 'Successful wam-ipe calculation',
    })
    .input(
      type({
        latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        altitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        day: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        hour: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        minute: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'N2_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Molecular nitrogen density in (/m3).\n',
        ),
        'O2_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Moleculary oxygen density in (/m3).\n',
        ),
        'O_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Oxygen atomic density in (/m3).\n',
        ),
        'eastward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Easterly component of neutral wind velocity in (m/s).\n',
        ),
        'northward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Northerly component of neutral wind velocity in (m/s).\n',
        ),
        'point?': type({
          'altitude?': 'number',
          'latitude?': 'number',
          'longitude?': 'number',
        }).describe('The given point in the request.'),
        'temp_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Temperature of the atmosphere in (K).\n',
        ),
        'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Total mass density (kg/m3).\n',
        ),
        'upward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Upward component of neutral wind velocity in (m/s).\n',
        ),
      }),
    ),
}
