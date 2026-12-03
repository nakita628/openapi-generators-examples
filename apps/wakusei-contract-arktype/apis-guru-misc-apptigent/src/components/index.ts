import { type } from 'arktype'

export const InputCalculateMinMaxSchema = type({
  input: type('number[]').describe('Colllection of values to calculate'),
  type: type("'Minimum' | 'Maximum'").describe('Minimum or Maximum'),
})

export type InputCalculateMinMaxSchema = typeof InputCalculateMinMaxSchema.infer

export const InputCalculateNumberSchema = type({
  decimals: type('number >= 0').describe('Round to number of decimal places'),
  input: type('number').describe('Numeric value to calculate'),
})

export type InputCalculateNumberSchema = typeof InputCalculateNumberSchema.infer

export const InputCalculateNumbersSchema = type({
  decimals: type('number >= 0').describe('Round to number of decimal places'),
  input: type('number').describe('Numeric value'),
  value: type('number').describe('Addend, subtrahend, factor, divisor or radicand'),
})

export type InputCalculateNumbersSchema = typeof InputCalculateNumbersSchema.infer

export const InputCalculatePowerSchema = type({
  decimals: type('number >= 0').describe('Round to number of decimal places'),
  input: type('number').describe('Number to raise'),
  power: type('number').describe('Power'),
})

export type InputCalculatePowerSchema = typeof InputCalculatePowerSchema.infer

export const InputCalculateSeriesSchema = type({
  decimals: type('number >= 0').describe('Round to number of decimal places'),
  input: type('number[]').describe('Colllection of values to calculate'),
})

export type InputCalculateSeriesSchema = typeof InputCalculateSeriesSchema.infer

export const InputCaseConversionSchema = type({
  alphacase: type("'Upper' | 'Lower' | 'Title'").describe('Case of conversion result'),
  input: type('string').describe('String containing the text to convert'),
})

export type InputCaseConversionSchema = typeof InputCaseConversionSchema.infer

export const InputCollectionConversionSchema = type({
  input: type('string[]').describe('Collection containing strings to convert'),
  name: type('string').describe('Collection name'),
})

export type InputCollectionConversionSchema = typeof InputCollectionConversionSchema.infer

export const InputCollectionConversionXMLSchema = type({
  child: type('string').describe('Name of child XML node(s)'),
  input: type('string[]').describe('Collection containing strings to convert'),
  root: type('string').describe('Name of root XML node'),
})

export type InputCollectionConversionXMLSchema = typeof InputCollectionConversionXMLSchema.infer

export const InputCollectionCountSchema = type({
  input: type('string[]').describe('Collection of items to count'),
})

export type InputCollectionCountSchema = typeof InputCollectionCountSchema.infer

export const InputCollectionFilterSchema = type({
  input: type('string[]').describe('Collection of strings to filter'),
  keywords: type('string').describe('Keywords (separate multiple values with commas)'),
  match: type("'Any' | 'All' | 'None'").describe('Match type'),
})

export type InputCollectionFilterSchema = typeof InputCollectionFilterSchema.infer

export const InputCollectionModifySchema = type({
  'index?': type('string').describe(
    'Index position for operation (leave blank to specify end of collection)',
  ),
  input: type('string[]').describe('Collection of values or objects to modify'),
  'item?': type('string').describe('Item (for multiple items, leave blank and use Items)'),
  'items?': type('string[]').describe(
    'Items (Collection, for a single item leave blank and use Item)',
  ),
})

export type InputCollectionModifySchema = typeof InputCollectionModifySchema.infer

export const InputCollectionReplaceSchema = type({
  ignoreCase: type('true | false').describe('Ignore case'),
  input: type('string[]').describe('Collection of strings'),
  match: type('string').describe('Match value'),
  replacement: type('string').describe('Replacement value'),
})

export type InputCollectionReplaceSchema = typeof InputCollectionReplaceSchema.infer

export const InputCollectionSearchSchema = type({
  'ignorecase?': type('true | false').describe('Ignore case when performing comparison'),
  input: type('string[]').describe('Collection of strings to search'),
  match: type('string').describe('Text to match'),
  'trim?': type('true | false').describe('Trim white space from comparison string'),
})

export type InputCollectionSearchSchema = typeof InputCollectionSearchSchema.infer

export const InputCollectionSearchNumericSchema = type({
  input: type('number[]').describe('Collection of strings to search'),
  match: type('number').describe('Number to match'),
  'type?': type("'Integer' | 'Decimal'").describe('Type of number - integer or decimal'),
})

export type InputCollectionSearchNumericSchema = typeof InputCollectionSearchNumericSchema.infer

export const InputCollectionSortSchema = type({
  input: type('string[]').describe('Collection of strings to sort'),
  order: type("'Ascending' | 'Descending'").describe('Sort order'),
})

export type InputCollectionSortSchema = typeof InputCollectionSortSchema.infer

export const InputCollectionSplitSchema = type({
  'index?': type('string').describe('Index location to split (leave empty to use Match value)'),
  input: type('string[]').describe('Collection of items to split'),
  'match?': type('string').describe(
    'String to match (explicit, case-insensitive, leave empty to use Index)',
  ),
})

export type InputCollectionSplitSchema = typeof InputCollectionSplitSchema.infer

export const InputConvertAngleSchema = type({
  input: 'number',
  source:
    "'Arcminute' | 'Arcsecond' | 'Centiradian' | 'Deciradian' | 'Degree' | 'Gradian' | 'Microdegree' | 'Microradian' | 'Millidegree' | 'Milliradian' | 'Nanodegree' | 'Nanoradian' | 'Radian' | 'Revolution'",
  target:
    "'Arcminute' | 'Arcsecond' | 'Centiradian' | 'Deciradian' | 'Degree' | 'Gradian' | 'Microdegree' | 'Microradian' | 'Millidegree' | 'Milliradian' | 'Nanodegree' | 'Nanoradian' | 'Radian' | 'Revolution'",
})

export type InputConvertAngleSchema = typeof InputConvertAngleSchema.infer

export const InputConvertAreaSchema = type({
  input: 'number',
  source:
    "'Acre' | 'Hectare' | 'SquareCentimeter' | 'SquareDecimeter' | 'SquareFoot' | 'SquareInch' | 'SquareKilometer' | 'SquareMeter' | 'SquareMicrometer' | 'SquareMile' | 'SquareMillimeter' | 'SquareYard'",
  target:
    "'Acre' | 'Hectare' | 'SquareCentimeter' | 'SquareDecimeter' | 'SquareFoot' | 'SquareInch' | 'SquareKilometer' | 'SquareMeter' | 'SquareMicrometer' | 'SquareMile' | 'SquareMillimeter' | 'SquareYard'",
})

export type InputConvertAreaSchema = typeof InputConvertAreaSchema.infer

export const InputConvertDistanceSchema = type({
  input: 'number',
  source:
    "'Centimeter' | 'Decimeter' | 'Fathom' | 'Foot' | 'Hectometer' | 'Inch' | 'Kilometer' | 'LightYear' | 'Meter' | 'Micrometer' | 'Mile' | 'Millimeter' | 'Nanometer' | 'NauticalMile' | 'Yard'",
  target:
    "'Centimeter' | 'Decimeter' | 'Fathom' | 'Foot' | 'Hectometer' | 'Inch' | 'Kilometer' | 'LightYear' | 'Meter' | 'Micrometer' | 'Mile' | 'Millimeter' | 'Nanometer' | 'NauticalMile' | 'Yard'",
})

export type InputConvertDistanceSchema = typeof InputConvertDistanceSchema.infer

export const InputConvertDurationSchema = type({
  input: 'number',
  source:
    "'Day' | 'Hour' | 'Microsecond' | 'Millisecond' | 'Minute' | 'Month' | 'Nanosecond' | 'Second' | 'Week' | 'Year'",
  target:
    "'Day' | 'Hour' | 'Microsecond' | 'Millisecond' | 'Minute' | 'Month' | 'Nanosecond' | 'Second' | 'Week' | 'Year'",
})

export type InputConvertDurationSchema = typeof InputConvertDurationSchema.infer

export const InputConvertEnergySchema = type({
  input: 'number',
  source:
    "'BritishThermalUnit' | 'Calorie' | 'ElectronVolt' | 'FootPound' | 'GigawattHour' | 'Joule' | 'Kilocalorie' | 'Kilojoule' | 'KilowattHour' | 'Megajoule' | 'MegawattHour' | 'TerawattHour' | 'Therm (EU)' | 'Therm (UK)' | 'Therm (US)' | 'WattHour'",
  target:
    "'BritishThermalUnit' | 'Calorie' | 'ElectronVolt' | 'FootPound' | 'GigawattHour' | 'Joule' | 'Kilocalorie' | 'Kilojoule' | 'KilowattHour' | 'Megajoule' | 'MegawattHour' | 'TerawattHour' | 'Therm (EU)' | 'Therm (UK)' | 'Therm (US)' | 'WattHour'",
})

export type InputConvertEnergySchema = typeof InputConvertEnergySchema.infer

export const InputConvertPowerSchema = type({
  input: 'number',
  source: type.enumerated(
    'BritishThermalUnitPerHour',
    'Decawatt',
    'Deciwatt',
    'ElectricalHorsepower',
    'Femtowatt',
    'Gigawatt',
    'HydraulicHorsepower',
    'Kilowatt',
    'MechanicalHorsepower',
    'Megawatt',
    'Microwatt',
    'Milliwatt',
    'Nanowatt',
    'Petawatt',
    'Picowatt',
    'Terawatt',
    'Watt',
  ),
  target: type.enumerated(
    'BritishThermalUnitPerHour',
    'Decawatt',
    'Deciwatt',
    'ElectricalHorsepower',
    'Femtowatt',
    'Gigawatt',
    'HydraulicHorsepower',
    'Kilowatt',
    'MechanicalHorsepower',
    'Megawatt',
    'Microwatt',
    'Milliwatt',
    'Nanowatt',
    'Petawatt',
    'Picowatt',
    'Terawatt',
    'Watt',
  ),
})

export type InputConvertPowerSchema = typeof InputConvertPowerSchema.infer

export const InputConvertSpeedSchema = type({
  input: 'number',
  source: type.enumerated(
    'CentimeterPerHour',
    'CentimeterPerMinute',
    'CentimeterPerSecond',
    'DecimeterPerMinute',
    'DecimeterPerSecond',
    'FootPerHour',
    'FootPerMinute',
    'FootPerSecond',
    'InchPerHour',
    'InchPerMinute',
    'InchPerSecond',
    'KilometerPerHour',
    'KilometerPerMinute',
    'KilometerPerSecond',
    'Knot',
    'MeterPerHour',
    'MeterPerMinute',
    'MeterPerSecond',
    'MicrometerPerMinute',
    'MicrometerPerSecond',
    'MilePerHour',
    'MillimeterPerHour',
    'MillimeterPerMinute',
    'MillimeterPerSecond',
    'NanometerPerMinute',
    'NanometerPerSecond',
    'YardPerHour',
    'YardPerMinute',
    'YardPerSecond',
  ),
  target: type.enumerated(
    'CentimeterPerHour',
    'CentimeterPerMinute',
    'CentimeterPerSecond',
    'DecimeterPerMinute',
    'DecimeterPerSecond',
    'FootPerHour',
    'FootPerMinute',
    'FootPerSecond',
    'InchPerHour',
    'InchPerMinute',
    'InchPerSecond',
    'KilometerPerHour',
    'KilometerPerMinute',
    'KilometerPerSecond',
    'Knot',
    'MeterPerHour',
    'MeterPerMinute',
    'MeterPerSecond',
    'MicrometerPerMinute',
    'MicrometerPerSecond',
    'MilePerHour',
    'MillimeterPerHour',
    'MillimeterPerMinute',
    'MillimeterPerSecond',
    'NanometerPerMinute',
    'NanometerPerSecond',
    'YardPerHour',
    'YardPerMinute',
    'YardPerSecond',
  ),
})

export type InputConvertSpeedSchema = typeof InputConvertSpeedSchema.infer

export const InputConvertTemperatureSchema = type({
  input: 'number',
  source: "'Celsius' | 'Fahrenheit' | 'Newton' | 'Kelvin'",
  target: "'Celsius' | 'Fahrenheit' | 'Newton' | 'Kelvin'",
})

export type InputConvertTemperatureSchema = typeof InputConvertTemperatureSchema.infer

export const InputConvertVolumeSchema = type({
  input: 'number',
  source: type.enumerated(
    'Centiliter',
    'CubicCentimeter',
    'CubicDecimeter',
    'CubicFoot',
    'CubicHectometer',
    'CubicInch',
    'CubicKilometer',
    'CubicMeter',
    'CubicMillimeter',
    'CubicYard',
    'Deciliter',
    'ImperialBeerBarrel',
    'ImperialGallon',
    'ImperialOunce',
    'ImperialPint',
    'Kiloliter',
    'Liter',
    'Microliter',
    'Milliliter',
    'Gallon',
    'Cup',
    'Ounce',
    'Pint',
    'Quart',
    'Tablespoon',
    'Teaspoon',
  ),
  target: type.enumerated(
    'Centiliter',
    'CubicCentimeter',
    'CubicDecimeter',
    'CubicFoot',
    'CubicHectometer',
    'CubicInch',
    'CubicKilometer',
    'CubicMeter',
    'CubicMillimeter',
    'CubicYard',
    'Deciliter',
    'ImperialBeerBarrel',
    'ImperialGallon',
    'ImperialOunce',
    'ImperialPint',
    'Kiloliter',
    'Liter',
    'Microliter',
    'Milliliter',
    'Gallon',
    'Cup',
    'Ounce',
    'Pint',
    'Quart',
    'Tablespoon',
    'Teaspoon',
  ),
})

export type InputConvertVolumeSchema = typeof InputConvertVolumeSchema.infer

export const InputConvertWeightSchema = type({
  input: 'number',
  source: type.enumerated(
    'Centigram',
    'Decagram',
    'Decigram',
    'Grain',
    'Gram',
    'Hectogram',
    'Kilogram',
    'Microgram',
    'Milligram',
    'Nanogram',
    'Ounce',
    'Pound',
    'Stone',
    'Solar Mass',
    'Earth Mass',
    'Slug',
    'Short Ton',
    'Long Ton',
    'Ton',
    'Megaton',
    'Short Hundredweight',
    'Long Hundredweight',
  ),
  target:
    "'Centigram' | 'Decagram' | 'Decigram' | 'Grain' | 'Gram' | 'Hectogram' | 'Kilogram' | 'Microgram' | 'Milligram' | 'Nanogram' | 'Ounce' | 'Pound' | 'Stone' | 'Ton'",
})

export type InputConvertWeightSchema = typeof InputConvertWeightSchema.infer

export const InputCsvConversionJSONSchema = type({
  header: type('boolean').describe('Include header row'),
  input: type('string').describe('CSV string'),
})

export type InputCsvConversionJSONSchema = typeof InputCsvConversionJSONSchema.infer

export const InputCurrencyConversionSchema = type({
  input: type('number').describe('Amount to convert'),
  source: type.enumerated(
    'USD',
    'AUD',
    'BGN',
    'BRL',
    'CAD',
    'CHF',
    'CNY',
    'CZK',
    'DKK',
    'EUR',
    'GBP',
    'HKD',
    'HRK',
    'HUF',
    'IDR',
    'ILS',
    'INR',
    'ISK',
    'JPY',
    'KRW',
    'MXN',
    'MYR',
    'NOK',
    'NZD',
    'PHP',
    'PLN',
    'RON',
    'RUB',
    'SGD',
    'SEK',
    'THB',
    'TRY',
    'ZAR',
  ),
  target: type.enumerated(
    'USD',
    'AUD',
    'BGN',
    'BRL',
    'CAD',
    'CHF',
    'CNY',
    'CZK',
    'DKK',
    'EUR',
    'GBP',
    'HKD',
    'HRK',
    'HUF',
    'IDR',
    'ILS',
    'INR',
    'ISK',
    'JPY',
    'KRW',
    'MXN',
    'MYR',
    'NOK',
    'NZD',
    'PHP',
    'PLN',
    'RON',
    'RUB',
    'SGD',
    'SEK',
    'THB',
    'TRY',
    'ZAR',
  ),
})

export type InputCurrencyConversionSchema = typeof InputCurrencyConversionSchema.infer

export const InputCurrencyFormatSchema = type({
  input: type('number').describe('Amount to format'),
  target: type.enumerated(
    'USD',
    'AUD',
    'BGN',
    'BRL',
    'CAD',
    'CHF',
    'CNY',
    'CZK',
    'DKK',
    'EUR',
    'GBP',
    'HKD',
    'HRK',
    'HUF',
    'IDR',
    'ILS',
    'INR',
    'ISK',
    'JPY',
    'KRW',
    'MXN',
    'MYR',
    'NOK',
    'NZD',
    'PHP',
    'PLN',
    'RON',
    'RUB',
    'SGD',
    'SEK',
    'THB',
    'TRY',
    'ZAR',
  ),
})

export type InputCurrencyFormatSchema = typeof InputCurrencyFormatSchema.infer

export const InputDataQuerySchema = type({
  input: type('string').describe('XML or JSON string'),
  query: type('string').describe('XPath or JSONPath query'),
})

export type InputDataQuerySchema = typeof InputDataQuerySchema.infer

export const InputDateTimeConversionSchema = type({
  'format?': type('string').describe("Display format (defaults to 'yyyy-MM-dd HH:mm:ss')"),
  input: type('string').describe('Source date and time'),
  source: type.enumerated(
    'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
    'Greenwich Standard Time - (GMT) Monrovia, Reykjavik',
    'W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna',
    'Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague',
    'Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb',
    'W. Central Africa Standard Time - (GMT+01:00) West Central Africa',
    'GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul',
    'Middle East Standard Time - (GMT+02:00) Beirut',
    'Egypt Standard Time - (GMT+02:00) Cairo',
    'South Africa Standard Time - (GMT+02:00) Harare, Pretoria',
    'FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius',
    'Israel Standard Time - (GMT+02:00) Jerusalem',
    'E. Europe Standard Time - (GMT+02:00) Minsk',
    'Namibia Standard Time - (GMT+02:00) Windhoek',
    'Arabic Standard Time - (GMT+03:00) Baghdad',
    'Arab Standard Time - (GMT+03:00) Kuwait, Riyadh',
    'Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd',
    'E. Africa Standard Time - (GMT+03:00) Nairobi',
    'Georgian Standard Time - (GMT+03:00) Tbilisi',
    'Iran Standard Time - (GMT+03:30) Tehran',
    'Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat',
    'Azerbaijan Standard Time - (GMT+04:00) Baku',
    'Mauritius Standard Time - (GMT+04:00) Port Louis',
    'Caucasus Standard Time - (GMT+04:00) Yerevan',
    'Afghanistan Standard Time - (GMT+04:30) Kabul',
    'Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg',
    'Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi',
    'West Asia Standard Time - (GMT+05:00) Tashkent',
    'India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi',
    'Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura',
    'Nepal Standard Time - (GMT+05:45) Kathmandu',
    'N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk',
    'Central Asia Standard Time - (GMT+06:00) Astana, Dhaka',
    'Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)',
    'SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta',
    'North Asia Standard Time - (GMT+07:00) Krasnoyarsk',
    'China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi',
    'North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar',
    'Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore',
    'W. Australia Standard Time - (GMT+08:00) Perth',
    'Taipei Standard Time - (GMT+08:00) Taipei',
    'Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo',
    'Korea Standard Time - (GMT+09:00) Seoul',
    'Yakutsk Standard Time - (GMT+09:00) Yakutsk',
    'Cen. Australia Standard Time - (GMT+09:30) Adelaide',
    'AUS Central Standard Time - (GMT+09:30) Darwin',
    'E. Australia Standard Time - (GMT+10:00) Brisbane',
    'AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney',
    'West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby',
    'Tasmania Standard Time - (GMT+10:00) Hobart',
    'Vladivostok Standard Time - (GMT+10:00) Vladivostok',
    'Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia',
    'New Zealand Standard Time - (GMT+12:00) Auckland, Wellington',
    'Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is.',
    "Tonga Standard Time - (GMT+13:00) Nuku'alofa",
    'Azores Standard Time - (GMT-01:00) Azores',
    'Cape Verde Standard Time - (GMT-01:00) Cape Verde Is.',
    'Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic',
    'E. South America Standard Time - (GMT-03:00) Brasilia',
    'Argentina Standard Time - (GMT-03:00) Buenos Aires',
    'SA Eastern Standard Time - (GMT-03:00) Georgetown',
    'Greenland Standard Time - (GMT-03:00) Greenland',
    'Montevideo Standard Time - (GMT-03:00) Montevideo',
    'Newfoundland Standard Time - (GMT-03:30) Newfoundland',
    'Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)',
    'SA Western Standard Time - (GMT-04:00) La Paz',
    'Central Brazilian Standard Time - (GMT-04:00) Manaus',
    'Pacific SA Standard Time - (GMT-04:00) Santiago',
    'Venezuela Standard Time - (GMT-04:30) Caracas',
    'SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco',
    'Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)',
    'US Eastern Standard Time - (GMT-05:00) Indiana (East)',
    'Central America Standard Time - (GMT-06:00) Central America',
    'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
    'Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey',
    'Canada Central Standard Time - (GMT-06:00) Saskatchewan',
    'US Mountain Standard Time - (GMT-07:00) Arizona',
    'Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan',
    'Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)',
    'Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)',
    'Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California',
    'Alaskan Standard Time - (GMT-09:00) Alaska',
    'Hawaiian Standard Time - (GMT-10:00) Hawaii',
    'Samoa Standard Time - (GMT-11:00) Midway Island, Samoa',
    'Dateline Standard Time - (GMT-12:00) International Date Line West',
  ),
  target: type.enumerated(
    'GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London',
    'Greenwich Standard Time - (GMT) Monrovia, Reykjavik',
    'W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna',
    'Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague',
    'Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb',
    'W. Central Africa Standard Time - (GMT+01:00) West Central Africa',
    'GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul',
    'Middle East Standard Time - (GMT+02:00) Beirut',
    'Egypt Standard Time - (GMT+02:00) Cairo',
    'South Africa Standard Time - (GMT+02:00) Harare, Pretoria',
    'FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius',
    'Israel Standard Time - (GMT+02:00) Jerusalem',
    'E. Europe Standard Time - (GMT+02:00) Minsk',
    'Namibia Standard Time - (GMT+02:00) Windhoek',
    'Arabic Standard Time - (GMT+03:00) Baghdad',
    'Arab Standard Time - (GMT+03:00) Kuwait, Riyadh',
    'Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd',
    'E. Africa Standard Time - (GMT+03:00) Nairobi',
    'Georgian Standard Time - (GMT+03:00) Tbilisi',
    'Iran Standard Time - (GMT+03:30) Tehran',
    'Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat',
    'Azerbaijan Standard Time - (GMT+04:00) Baku',
    'Mauritius Standard Time - (GMT+04:00) Port Louis',
    'Caucasus Standard Time - (GMT+04:00) Yerevan',
    'Afghanistan Standard Time - (GMT+04:30) Kabul',
    'Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg',
    'Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi',
    'West Asia Standard Time - (GMT+05:00) Tashkent',
    'India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi',
    'Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura',
    'Nepal Standard Time - (GMT+05:45) Kathmandu',
    'N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk',
    'Central Asia Standard Time - (GMT+06:00) Astana, Dhaka',
    'Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)',
    'SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta',
    'North Asia Standard Time - (GMT+07:00) Krasnoyarsk',
    'China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi',
    'North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar',
    'Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore',
    'W. Australia Standard Time - (GMT+08:00) Perth',
    'Taipei Standard Time - (GMT+08:00) Taipei',
    'Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo',
    'Korea Standard Time - (GMT+09:00) Seoul',
    'Yakutsk Standard Time - (GMT+09:00) Yakutsk',
    'Cen. Australia Standard Time - (GMT+09:30) Adelaide',
    'AUS Central Standard Time - (GMT+09:30) Darwin',
    'E. Australia Standard Time - (GMT+10:00) Brisbane',
    'AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney',
    'West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby',
    'Tasmania Standard Time - (GMT+10:00) Hobart',
    'Vladivostok Standard Time - (GMT+10:00) Vladivostok',
    'Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia',
    'New Zealand Standard Time - (GMT+12:00) Auckland, Wellington',
    'Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is.',
    "Tonga Standard Time - (GMT+13:00) Nuku'alofa",
    'Azores Standard Time - (GMT-01:00) Azores',
    'Cape Verde Standard Time - (GMT-01:00) Cape Verde Is.',
    'Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic',
    'E. South America Standard Time - (GMT-03:00) Brasilia',
    'Argentina Standard Time - (GMT-03:00) Buenos Aires',
    'SA Eastern Standard Time - (GMT-03:00) Georgetown',
    'Greenland Standard Time - (GMT-03:00) Greenland',
    'Montevideo Standard Time - (GMT-03:00) Montevideo',
    'Newfoundland Standard Time - (GMT-03:30) Newfoundland',
    'Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)',
    'SA Western Standard Time - (GMT-04:00) La Paz',
    'Central Brazilian Standard Time - (GMT-04:00) Manaus',
    'Pacific SA Standard Time - (GMT-04:00) Santiago',
    'Venezuela Standard Time - (GMT-04:30) Caracas',
    'SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco',
    'Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)',
    'US Eastern Standard Time - (GMT-05:00) Indiana (East)',
    'Central America Standard Time - (GMT-06:00) Central America',
    'Central Standard Time - (GMT-06:00) Central Time (US & Canada)',
    'Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey',
    'Canada Central Standard Time - (GMT-06:00) Saskatchewan',
    'US Mountain Standard Time - (GMT-07:00) Arizona',
    'Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan',
    'Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)',
    'Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)',
    'Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California',
    'Alaskan Standard Time - (GMT-09:00) Alaska',
    'Hawaiian Standard Time - (GMT-10:00) Hawaii',
    'Samoa Standard Time - (GMT-11:00) Midway Island, Samoa',
    'Dateline Standard Time - (GMT-12:00) International Date Line West',
  ),
})

export type InputDateTimeConversionSchema = typeof InputDateTimeConversionSchema.infer

export const InputDateTimeDifferenceSchema = type({
  dateTime1: type('string').describe('First date/time value'),
  dateTime2: type('string').describe('Second date/time value'),
})

export type InputDateTimeDifferenceSchema = typeof InputDateTimeDifferenceSchema.infer

export const InputDateTimeFormatSchema = type({
  culture: type
    .enumerated(
      'en-US',
      'af-ZA',
      'ar-AE',
      'ar-BH',
      'ar-DZ',
      'ar-EG',
      'ar-IQ',
      'ar-JO',
      'ar-KW',
      'ar-LB',
      'ar-LY',
      'ar-MA',
      'ar-OM',
      'ar-QA',
      'ar-SA',
      'ar-SY',
      'ar-TN',
      'ar-YE',
      'az-AZ',
      'be-BY',
      'bg-BG',
      'bs-BA',
      'ca-ES',
      'cs-CZ',
      'cy-GB',
      'da-DK',
      'de-AT',
      'de-CH',
      'de-DE',
      'de-LI',
      'de-LU',
      'el-GR',
      'en-AU',
      'en-BZ',
      'en-CA',
      'en-CB',
      'en-GB',
      'en-IE',
      'en-JM',
      'en-NZ',
      'en-PH',
      'en-TT',
      'en-ZA',
      'en-ZW',
      'es-AR',
      'es-BO',
      'es-CL',
      'es-CO',
      'es-CR',
      'es-DO',
      'es-EC',
      'es-ES',
      'es-GT',
      'es-HN',
      'es-MX',
      'es-NI',
      'es-PA',
      'es-PE',
      'es-PR',
      'es-PY',
      'es-SV',
      'es-UY',
      'es-VE',
      'et-EE',
      'eu-ES',
      'fa-IR',
      'fi-FI',
      'fo-FO',
      'fr-BE',
      'fr-CA',
      'fr-CH',
      'fr-FR',
      'fr-LU',
      'fr-MC',
      'gl-ES',
      'gu-IN',
      'he-IL',
      'hi-IN',
      'hr-BA',
      'hr-HR',
      'hu-HU',
      'hy-AM',
      'id-ID',
      'is-IS',
      'it-CH',
      'it-IT',
      'ja-JP',
      'ka-GE',
      'kk-KZ',
      'kn-IN',
      'ko-KR',
      'ky-KG',
      'lt-LT',
      'lv-LV',
      'mi-NZ',
      'mn-MN',
      'mr-IN',
      'ms-BN',
      'ms-MY',
      'mt-MT',
      'nl-BE',
      'nl-NL',
      'nn-NO',
      'ns-ZA',
      'pa-IN',
      'pl-PL',
      'ps-AR',
      'pt-BR',
      'pt-PT',
      'ro-RO',
      'ru-RU',
      'sa-IN',
      'sk-SK',
      'sl-SI',
      'sq-AL',
      'sr-BA',
      'sr-SP',
      'sv-FI',
      'sv-SE',
      'sw-KE',
      'ta-IN',
      'te-IN',
      'th-TH',
      'tl-PH',
      'tn-ZA',
      'tr-TR',
      'uk-UA',
      'ur-PK',
      'uz-UZ',
      'vi-VN',
      'zh-CN',
      'zh-HK',
      'zh-MO',
      'zh-SG',
      'zh-TW',
      'zu-ZA',
    )
    .describe('Language culture'),
  format: type('string').describe('Output format'),
  input: type('string').describe('Source date and time'),
})

export type InputDateTimeFormatSchema = typeof InputDateTimeFormatSchema.infer

export const InputDateTimeInfoSchema = type({
  culture: type
    .enumerated(
      'en-US',
      'af-ZA',
      'ar-AE',
      'ar-BH',
      'ar-DZ',
      'ar-EG',
      'ar-IQ',
      'ar-JO',
      'ar-KW',
      'ar-LB',
      'ar-LY',
      'ar-MA',
      'ar-OM',
      'ar-QA',
      'ar-SA',
      'ar-SY',
      'ar-TN',
      'ar-YE',
      'az-AZ',
      'be-BY',
      'bg-BG',
      'bs-BA',
      'ca-ES',
      'cs-CZ',
      'cy-GB',
      'da-DK',
      'de-AT',
      'de-CH',
      'de-DE',
      'de-LI',
      'de-LU',
      'el-GR',
      'en-AU',
      'en-BZ',
      'en-CA',
      'en-CB',
      'en-GB',
      'en-IE',
      'en-JM',
      'en-NZ',
      'en-PH',
      'en-TT',
      'en-ZA',
      'en-ZW',
      'es-AR',
      'es-BO',
      'es-CL',
      'es-CO',
      'es-CR',
      'es-DO',
      'es-EC',
      'es-ES',
      'es-GT',
      'es-HN',
      'es-MX',
      'es-NI',
      'es-PA',
      'es-PE',
      'es-PR',
      'es-PY',
      'es-SV',
      'es-UY',
      'es-VE',
      'et-EE',
      'eu-ES',
      'fa-IR',
      'fi-FI',
      'fo-FO',
      'fr-BE',
      'fr-CA',
      'fr-CH',
      'fr-FR',
      'fr-LU',
      'fr-MC',
      'gl-ES',
      'gu-IN',
      'he-IL',
      'hi-IN',
      'hr-BA',
      'hr-HR',
      'hu-HU',
      'hy-AM',
      'id-ID',
      'is-IS',
      'it-CH',
      'it-IT',
      'ja-JP',
      'ka-GE',
      'kk-KZ',
      'kn-IN',
      'ko-KR',
      'ky-KG',
      'lt-LT',
      'lv-LV',
      'mi-NZ',
      'mn-MN',
      'mr-IN',
      'ms-BN',
      'ms-MY',
      'mt-MT',
      'nl-BE',
      'nl-NL',
      'nn-NO',
      'ns-ZA',
      'pa-IN',
      'pl-PL',
      'ps-AR',
      'pt-BR',
      'pt-PT',
      'ro-RO',
      'ru-RU',
      'sa-IN',
      'sk-SK',
      'sl-SI',
      'sq-AL',
      'sr-BA',
      'sr-SP',
      'sv-FI',
      'sv-SE',
      'sw-KE',
      'ta-IN',
      'te-IN',
      'th-TH',
      'tl-PH',
      'tn-ZA',
      'tr-TR',
      'uk-UA',
      'ur-PK',
      'uz-UZ',
      'vi-VN',
      'zh-CN',
      'zh-HK',
      'zh-MO',
      'zh-SG',
      'zh-TW',
      'zu-ZA',
    )
    .describe('Language culture'),
  input: type('string').describe('Source date and time'),
})

export type InputDateTimeInfoSchema = typeof InputDateTimeInfoSchema.infer

export const InputGenerateHashSchema = type({
  algorithm: type("'MD5' | 'SHA1' | 'SHA256' | 'SHA384' | 'SHA512'").describe('Hash algorithm'),
  input: type('string').describe('Hash source string'),
})

export type InputGenerateHashSchema = typeof InputGenerateHashSchema.infer

export const InputGenerateUniqueIDSchema = type({
  uppercase: type('true | false').describe('All uppercase alpha characters'),
})

export type InputGenerateUniqueIDSchema = typeof InputGenerateUniqueIDSchema.infer

export const InputJoinStringsSchema = type({
  input: type('string[]').describe('Collection of strings to be joined'),
  lower: type('true | false').describe('Convert strings in collection to lowercase'),
  separator: type('string').describe('Separator character'),
  trim: type('true | false').describe('Trim strings in collection'),
})

export type InputJoinStringsSchema = typeof InputJoinStringsSchema.infer

export const InputJsonConversionCSVSchema = type({
  header: type('boolean').describe('Include header row'),
  input: type('string').describe('JSON array object'),
  'omit?': type('string').describe('Columns to omit (comma separated)'),
  'order?': type('string').describe('Column order (comma separated)'),
})

export type InputJsonConversionCSVSchema = typeof InputJsonConversionCSVSchema.infer

export const InputJsonConversionHTMLSchema = type({
  'alternate?': type('string').describe('Alternate header row markup'),
  'attributes?': type('string').describe('Optional table attributes (single quoted values)'),
  header: type('boolean').describe('Include header row'),
  input: type('string').describe('JSON array object'),
  'omit?': type('string').describe('Columns to omit (comma separated)'),
  'order?': type('string').describe('Column order (comma separated)'),
})

export type InputJsonConversionHTMLSchema = typeof InputJsonConversionHTMLSchema.infer

export const InputJsonConversionXMLSchema = type({
  input: type('string').describe('JSON array object'),
  root: type('string').describe('Name of root node'),
})

export type InputJsonConversionXMLSchema = typeof InputJsonConversionXMLSchema.infer

export const InputMarketIndexSchema = type({
  'date?': type('string').describe('Date (yyyy-MM-dd, leave empty for last trading day)'),
  symbol: type
    .enumerated(
      'DJA.INDX (Dow Jones Composite Average)',
      'DJI.INDX (Dow Jones Industrial Average)',
      'DJT.INDX (Dow Jones Transportation)',
      'DJUS.INDX (Dow Jones US)',
      'DXY.INDX (US Dollar Index)',
      'GDOW.INDX (Global Dow USD)',
      'NY.INDX (NYSE US 100 Index)',
      'NYA.INDX (NYSE Composite)',
      'IXIC.INDX (NASDAQ Composite)',
      'NDX.INDX (NASDAQ 100)',
      'GSPC.INDX (S&P 500)',
      'ES.INDX (S&P 500 Futures)',
      'MID.INDX (S&P Midcap 400)',
      'GPTSE.INDX (S&P TSX Composite Index [Canada])',
      'FTSE.INDX (FTSE 100 Index [UK])',
      'CDAXX.INDX (DAX Composite Index [Germany])',
      'GDAXI.INDX (DAX Index [Germany])',
      'HSCE.INDX (Hang Seng China Enterprise (CEI))',
      'HSI.INDX (Hang Seng Index [Hong Kong])',
      'N100.INDX (EuroNext 100)',
      'N225.INDX (Nikkei 225 Index)',
      'RTSI.INDX (RTSI Index [Russia])',
      'SSEC.INDX (Shanghai Composite)',
      'SSMI.INDX (Swiss Market Index)',
    )
    .describe('Market index'),
})

export type InputMarketIndexSchema = typeof InputMarketIndexSchema.infer

export const InputNumberRangeSchema = type({
  end: type('number >= 0').describe('End of range'),
  start: type('number >= 0').describe('Start of range'),
})

export type InputNumberRangeSchema = typeof InputNumberRangeSchema.infer

export const InputQRCodeSchema = type({
  input: type('string').describe('Text value(s) (vertical bar delimited by type)'),
  payload: type
    .enumerated(
      'Plain Text (string)',
      'Bitcoin Payment (address|amount|label|message)',
      'Bookmark (url|title)',
      "Calendar Event (subject|description|location|start|end|allDayEvent['true' or 'false']|format ['universal' or 'iCal'])",
      'Geolocation (latitude|longitude)',
      'Mail (recipient|subject|message)',
      'Phone Number (string)',
      'SMS (number|message)',
      'URL (string)',
      "WiFi (ssid|password|authenticationMode ['WEP', 'WPA' or 'WPA2'])",
    )
    .describe('Payload type'),
})

export type InputQRCodeSchema = typeof InputQRCodeSchema.infer

export const InputRedactStringSchema = type({
  'regex?': type('string').describe('Regular expression pattern for matching strings'),
  source: type('string').describe('String containing the complete text'),
  'value?': type('string').describe('Individual string to redact'),
  'values?': type('string[]').describe('Collection of strings to redact'),
})

export type InputRedactStringSchema = typeof InputRedactStringSchema.infer

export const InputReplaceStringSchema = type({
  replacement: type('string').describe('Replacement text'),
  source: type('string').describe('String containing the text to be replaced'),
  value: type('string').describe('Text to replace'),
})

export type InputReplaceStringSchema = typeof InputReplaceStringSchema.infer

export const InputSplitStringSchema = type({
  characters: type('string').describe('One or more characters that will be used to split the text'),
  input: type('string').describe('Text to split'),
})

export type InputSplitStringSchema = typeof InputSplitStringSchema.infer

export const InputStockPricesSchema = type({
  'date?': type('string').describe('Date (yyyy-MM-dd, leave empty for latest)'),
  'exchange?': type
    .enumerated(
      'XNYS (New York Stock Exchange)',
      'XNAS (NASDAQ Stock Exchange)',
      'XBRU (Euronext Brussels)',
      'XTSE (Toronto Stock Exchange)',
      'XCNQ (Candadian Securities Exchange)',
      'XSHG (Shanghai Stock Exchange)',
      'XCSE (Copenhagen Stock Exchange)',
      'XPAR (Euronext Paris)',
      'XFRA (Deutsche Borse)',
      'XHKG (Hong Kong Stock Exchange)',
      'XNSE (National Stock Exchange India)',
      'XTAE (Tel Aviv Stock Exchange)',
      'XNGO (Nagoya Stock Exchange)',
      'XFKA (Fukuoka Stock Exchange)',
      'XSAP (Sapporo Stock Exchange)',
      'XMEX (Mexican Stock Exchange)',
      'XNZE (New Zealand Stock Exchange)',
      'XLIS (Euronext Lisbon)',
      'MISX (Moscow Stock Exchange)',
      'XSES (Singapore Stock Exchange)',
      'XLON (London Stock Exchange)',
      'XASE (American Stock Exchange)',
      'XASX (Australia Stock Exchange)',
      'XDFM (Dubai Financial Market)',
      'XBKK (Stock Exchange of Thailand)',
      'XSWX (SIX Swiss Exchange)',
      'XSTO (Stockholm Stock Exchange)',
      'BMEX (Bolsas y Mercados Españoles)',
      'XJSE (Johannesburg Stock Exchange)',
    )
    .describe('Stock exchange'),
  symbols: type('string').describe('Stock ticker symbols (comma-separated, max 20)'),
})

export type InputStockPricesSchema = typeof InputStockPricesSchema.infer

export const InputStringSchema = type({
  source: type('string').describe('String variable or text value'),
})

export type InputStringSchema = typeof InputStringSchema.infer

export const InputStringComparisonSchema = type({
  compare: type('string').describe('Comparison string'),
  input: type('string').describe('Original string'),
  lower: type('true | false').describe('Convert strings to lowercase before comparison'),
  trim: type('true | false').describe('Trim strings before comparison'),
})

export type InputStringComparisonSchema = typeof InputStringComparisonSchema.infer

export const InputStringContainsSchema = type({
  find: type('string').describe('Text to match'),
  input: type('string').describe('Text to search'),
  lower: type('true | false').describe('Convert strings to lowercase'),
})

export type InputStringContainsSchema = typeof InputStringContainsSchema.infer

export const InputStringToFileSchema = type({
  extension: type("'TXT' | 'CSV' | 'HTML' | 'XML' | 'CSS' | 'JSON' | 'JS'").describe(
    'File extension',
  ),
  filename: type('string').describe('Name of file (without extension)'),
  input: type('string').describe('Text string (body of file)'),
})

export type InputStringToFileSchema = typeof InputStringToFileSchema.infer

export const InputTextToSpeechSchema = type({
  text: type('string').describe('Text to convert (10,000 characters max)'),
  type: type("'PlainText' | 'SSML'").describe('Text or file type'),
  voice: type
    .enumerated(
      'ar-EG, Hoda (Female)',
      'ar-SA, Naayf (Male)',
      'bg-BG, Ivan (Male)',
      'ca-ES, Herena (Female)',
      'cs-CZ, Jakub (Male)',
      'da-DK, Helle (Female)',
      'de-AT, Michael (Male)',
      'de-CH, Karsten (Male)',
      'de-DE, Hedda (Female)',
      'de-DE, Stefan (Male)',
      'el-GR, Stefanos (Male)',
      'en-AU, Catherine (Female)',
      'en-AU, Hayley (Female)',
      'en-CA, Heather (Female)',
      'en-CA, Linda (Female)',
      'en-GB, George (Male)',
      'en-GB, Hazel (Female)',
      'en-GB, Susan (Female)',
      'en-IE, Sean (Male)',
      'en-IN, Heera (Female)',
      'en-IN, Priya (Female)',
      'en-IN, Ravi (Male)',
      'en-US, Aria (Female)',
      'en-US, Benjamin (Male)',
      'en-US, Guy (Male)',
      'en-US, Zira (Female)',
      'es-ES, Helena (Female)',
      'es-ES, Laura (Female)',
      'es-ES, Pablo (Male)',
      'es-MX, Hilda (Female)',
      'es-MX, Raul (Male)',
      'fi-FI, Heidi (Female)',
      'fr-CA, Caroline (Female)',
      'fr-CA, Harmonie (Female)',
      'fr-CH, Guillaume (Male)',
      'fr-FR, Hortense (Female)',
      'fr-FR, Julie (Female)',
      'fr-FR, Paul (Male)',
      'he-IL, Asaf (Male)',
      'hi-IN, Hemant (Male)',
      'hi-IN, Kalpana (Female)',
      'hr-HR, Matej (Male)',
      'hu-HU, Szabolcs (Male)',
      'id-ID, Andika (Male)',
      'it-IT, Cosimo (Male)',
      'it-IT, Lucia (Female)',
      'ja-JP, Ayumi (Female)',
      'ja-JP, Haruka (Female)',
      'ja-JP, Ichiro (Male)',
      'ko-KR, Heami (Female)',
      'ms-MY, Rizwan (Male)',
      'nb-NO, Hulda (Female)',
      'nl-NL, Hanna (Female)',
      'pl-PL, Paulina (Female)',
      'pt-BR, Daniel (Male)',
      'pt-BR, Heloisa (Female)',
      'pt-PT, Helia (Female)',
      'ro-RO, Andrei (Male)',
      'ru-RU, Ekaterina (Female)',
      'ru-RU, Irina (Female)',
      'ru-RU, Pavel (Male)',
      'sk-SK, Filip (Male)',
      'sl-SI, Lado (Male)',
      'sv-SE, Hedvig (Female)',
      'ta-IN, Valluvar (Male)',
      'te-IN, Chitra (Female)',
      'th-TH, Pattara (Male)',
      'tr-TR, Seda (Female)',
      'vi-VN, An (Male)',
      'zh-CN, Huihui (Female)',
      'zh-CN, Kangkang (Male)',
      'zh-CN, Yaoyao (Female)',
      'zh-HK, Danny (Male)',
      'zh-HK, Tracy (Female)',
      'zh-TW, HanHan (Female)',
      'zh-TW, Yating (Female)',
      'zh-TW, Zhiwei (Male)',
    )
    .describe('Voice locale (must match language of input text)'),
})

export type InputTextToSpeechSchema = typeof InputTextToSpeechSchema.infer

export const InputTranslateStringSchema = type({
  input: type('string').describe('String containing the text to be translated'),
  language: type
    .enumerated(
      'Arabic',
      'Chinese (Simplified)',
      'Czech',
      'Danish',
      'Dutch',
      'English',
      'Finnish',
      'French',
      'German',
      'Greek',
      'Hindi',
      'Hungarian',
      'Italian',
      'Japanese',
      'Klingon',
      'Korean',
      'Norweigan',
      'Polish',
      'Portuguese',
      'Russian',
      'Spanish',
      'Swedish',
      'Turkish',
      'Vietnamese',
      'Welsh',
    )
    .describe('Translation language'),
})

export type InputTranslateStringSchema = typeof InputTranslateStringSchema.infer

export const InputTrimStringSchema = type({
  source: type('string').describe('String containing the text to be trimmed'),
  type: type("'Start' | 'End' | 'Both'").describe('Type of white space to remove'),
})

export type InputTrimStringSchema = typeof InputTrimStringSchema.infer

export const InputVerifyHashSchema = type({
  algorithm: type("'MD5' | 'SHA1' | 'SHA256' | 'SHA384' | 'SHA512'").describe('Hash algorithm'),
  hash: type('string').describe('Hashed result'),
  input: type('string').describe('Original source string'),
})

export type InputVerifyHashSchema = typeof InputVerifyHashSchema.infer

export const InputXmlConversionJSONSchema = type({ input: type('string').describe('XML string') })

export type InputXmlConversionJSONSchema = typeof InputXmlConversionJSONSchema.infer

export const OutputBooleanSchema = type({ 'result?': type('boolean').describe('Result') })

export type OutputBooleanSchema = typeof OutputBooleanSchema.infer

export const OutputCollectionNumberSchema = type({
  'item?': type('number').describe('First Value'),
  'items?': type('number[]').describe('All Values'),
  'status?': type('boolean').describe('Success'),
})

export type OutputCollectionNumberSchema = typeof OutputCollectionNumberSchema.infer

export const OutputCollectionResultSchema = type({
  'result?': type('string[]').describe('Modified collection result'),
})

export type OutputCollectionResultSchema = typeof OutputCollectionResultSchema.infer

export const OutputCollectionStringSchema = type({
  'item?': type('string').describe('First Value'),
  'items?': type('string[]').describe('All Values'),
  'status?': type('boolean').describe('Success'),
})

export type OutputCollectionStringSchema = typeof OutputCollectionStringSchema.infer

export const OutputDateDifferenceSchema = type({
  'days?': type('number').describe('Days'),
  'hours?': type('number').describe('Hours'),
  'milliseconds?': type('number').describe('Milliseconds'),
  'minutes?': type('number').describe('Minutes'),
  'months?': type('number').describe('Months'),
  'ticks?': type('number').describe('Ticks'),
  'totalDays?': type('number').describe('Total Days'),
  'totalHours?': type('number').describe('Total Hours'),
  'totalMilliseconds?': type('number').describe('Total Milliseconds'),
  'totalMinutes?': type('number').describe('Total Minutes'),
  'totalMonths?': type('number').describe('Total Months'),
  'totalSeconds?': type('number').describe('Total Seconds'),
  'totalYears?': type('number').describe('Total Years'),
  'years?': type('number').describe('Years'),
})

export type OutputDateDifferenceSchema = typeof OutputDateDifferenceSchema.infer

export const OutputDateInfoSchema = type({
  'DayOfWeek?': type('number').describe('DayOfWeek'),
  'DayOfYear?': type('number').describe('DayOfYear'),
  'MinutesInDay?': type('number').describe('MinutesInDay'),
  'SecondsInDay?': type('number').describe('SecondsInDay'),
  'Ticks?': type('number').describe('Ticks'),
  'WeekOfYear?': type('number').describe('WeekOfYear'),
})

export type OutputDateInfoSchema = typeof OutputDateInfoSchema.infer

export const OutputFileByteSchema = type({
  'result?': type('string')
    .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
    .describe('Result'),
})

export type OutputFileByteSchema = typeof OutputFileByteSchema.infer

export const OutputMarketIndexSchema = type({
  'adj_close?': type('number').describe('Adjusted close value'),
  'adj_high?': type('number').describe('Adjusted high value'),
  'adj_low?': type('number').describe('Adjusted low value'),
  'adj_open?': type('number').describe('Adjusted open value'),
  'adj_volume?': type('number').describe('Adjusted trading volume'),
  'close?': type('number').describe('Close value'),
  'date?': type('string').describe('Date'),
  'exchange?': type('string').describe('Market exchange'),
  'high?': type('number').describe('High value'),
  'low?': type('number').describe('Low value'),
  'open?': type('number').describe('Open value'),
  'symbol?': type('string').describe('Index symbol'),
  'volume?': type('number').describe('Trading volume'),
})

export type OutputMarketIndexSchema = typeof OutputMarketIndexSchema.infer

export const OutputMultiCollectionSchema = type({
  'result1?': type('string[]').describe('First collection result'),
  'result2?': type('string[]').describe('Second collection result'),
})

export type OutputMultiCollectionSchema = typeof OutputMultiCollectionSchema.infer

export const OutputNumberSchema = type({ 'result?': type('number').describe('Result') })

export type OutputNumberSchema = typeof OutputNumberSchema.infer

export const OutputStockPriceSchema = type({
  'result?': type(
    type({
      'close?': type('number').describe('Close'),
      'date?': type('string').describe('Date'),
      'exchange?': type('string').describe('Stock exchange'),
      'high?': type('number').describe('High'),
      'low?': type('number').describe('Low'),
      'open?': type('number').describe('Open'),
      'symbol?': type('string').describe('Ticker symbol'),
      'volume?': type('number').describe('Volume'),
    }),
  )
    .array()
    .describe('Stock price information'),
})

export type OutputStockPriceSchema = typeof OutputStockPriceSchema.infer

export const OutputStringSchema = type({ 'result?': type('string').describe('Result') })

export type OutputStringSchema = typeof OutputStringSchema.infer

export const OutputStringArraySchema = type({ 'data?': type('string[]').describe('data') })

export type OutputStringArraySchema = typeof OutputStringArraySchema.infer
