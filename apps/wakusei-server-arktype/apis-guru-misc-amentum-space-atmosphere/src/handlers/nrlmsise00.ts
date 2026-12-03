import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNrlmsise00 = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
