import { type } from 'arktype'

export const DateTimeJsonResponseSchema = type({
  abbreviation: type('string').describe('the abbreviated name of the timezone'),
  client_ip: type('string').describe('the IP of the client making the request'),
  datetime: type('string').describe(
    'an ISO8601-valid string representing the current, local date/time',
  ),
  day_of_week: type('number.integer').describe('current day number of the week, where sunday is 0'),
  day_of_year: type('number.integer').describe('ordinal date of the current year'),
  dst: type('boolean').describe('flag indicating whether the local time is in daylight savings'),
  'dst_from?': type('string').describe(
    'an ISO8601-valid string representing the datetime when daylight savings started for this timezone',
  ),
  dst_offset: type('number.integer').describe(
    'the difference in seconds between the current local time and daylight saving time for the location',
  ),
  'dst_until?': type('string').describe(
    'an ISO8601-valid string representing the datetime when daylight savings will end for this timezone',
  ),
  'raw_offset?': type('number.integer').describe(
    'the difference in seconds between the current local time and the time in UTC, excluding any daylight saving difference (see dst_offset)',
  ),
  timezone: type('string').describe('timezone in `Area/Location` or `Area/Location/Region` format'),
  unixtime: type('number.integer').describe('number of seconds since the Epoch'),
  utc_datetime: type('string').describe(
    'an ISO8601-valid string representing the current date/time in UTC',
  ),
  utc_offset: type('string').describe('an ISO8601-valid string representing the offset from UTC'),
  week_number: type('number.integer').describe('the current week number'),
})

export type DateTimeJsonResponseSchema = typeof DateTimeJsonResponseSchema.infer

export const DateTimeTextResponseSchema = type('string').describe(
  'time zone details, as per the DateTimeJsonResponse response, in the format `key: value`, one item per line',
)

export type DateTimeTextResponseSchema = typeof DateTimeTextResponseSchema.infer

export const ErrorJsonResponseSchema = type({
  error: type('string').describe('details about the error encountered'),
})

export type ErrorJsonResponseSchema = typeof ErrorJsonResponseSchema.infer

export const ErrorTextResponseSchema = type('string').describe(
  'details about the error encountered in plain text',
)

export type ErrorTextResponseSchema = typeof ErrorTextResponseSchema.infer

export const ListJsonResponseSchema = type('string[]').describe('a list of available timezones')

export type ListJsonResponseSchema = typeof ListJsonResponseSchema.infer

export const ListTextResponseSchema = type('string').describe(
  'a list of available timezones, one per line',
)

export type ListTextResponseSchema = typeof ListTextResponseSchema.infer
