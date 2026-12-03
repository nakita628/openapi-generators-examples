import { Effect, Schema, SchemaTransformation } from 'effect'

export const LocationTypeEnumSchema = Schema.Literal('Point')

export type LocationTypeEnumSchema = Schema.Schema.Type<typeof LocationTypeEnumSchema>

export const LocationSchema = Schema.Struct({
  coordinates: Schema.Array(Schema.Number).check(Schema.isBetweenLength(2, 2)),
  type: LocationTypeEnumSchema,
})

export type LocationSchema = Schema.Schema.Type<typeof LocationSchema>

export const NestedAddressSchema = Schema.Struct({
  apartment_number: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  country_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
  ),
  formatted_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  geocode_failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  geocoded_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  google_place_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  house_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  point_of_interest: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  raw_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  state: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  street: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
})

export type NestedAddressSchema = Schema.Schema.Type<typeof NestedAddressSchema>

export const AccountBillingMethodEnumSchema = Schema.Literals([
  'braintree',
  'free',
  'invoice',
  'stripe',
  'trial',
])

export type AccountBillingMethodEnumSchema = Schema.Schema.Type<
  typeof AccountBillingMethodEnumSchema
>

export const CountryCodeEnumSchema = Schema.Literals([
  'AW',
  'AF',
  'AO',
  'AI',
  'AX',
  'AL',
  'AD',
  'AE',
  'AR',
  'AM',
  'AS',
  'AQ',
  'TF',
  'AG',
  'AU',
  'AT',
  'AZ',
  'BI',
  'BE',
  'BJ',
  'BQ',
  'BF',
  'BD',
  'BG',
  'BH',
  'BS',
  'BA',
  'BL',
  'BY',
  'BZ',
  'BM',
  'BO',
  'BR',
  'BB',
  'BN',
  'BT',
  'BV',
  'BW',
  'CF',
  'CA',
  'CC',
  'CH',
  'CL',
  'CN',
  'CI',
  'CM',
  'CD',
  'CG',
  'CK',
  'CO',
  'KM',
  'CV',
  'CR',
  'CU',
  'CW',
  'CX',
  'KY',
  'CY',
  'CZ',
  'DE',
  'DJ',
  'DM',
  'DK',
  'DO',
  'DZ',
  'EC',
  'EG',
  'ER',
  'EH',
  'ES',
  'EE',
  'ET',
  'FI',
  'FJ',
  'FK',
  'FR',
  'FO',
  'FM',
  'GA',
  'GB',
  'GE',
  'GG',
  'GH',
  'GI',
  'GN',
  'GP',
  'GM',
  'GW',
  'GQ',
  'GR',
  'GD',
  'GL',
  'GT',
  'GF',
  'GU',
  'GY',
  'HK',
  'HM',
  'HN',
  'HR',
  'HT',
  'HU',
  'ID',
  'IM',
  'IN',
  'IO',
  'IE',
  'IR',
  'IQ',
  'IS',
  'IL',
  'IT',
  'JM',
  'JE',
  'JO',
  'JP',
  'KZ',
  'KE',
  'KG',
  'KH',
  'KI',
  'KN',
  'KR',
  'KW',
  'LA',
  'LB',
  'LR',
  'LY',
  'LC',
  'LI',
  'LK',
  'LS',
  'LT',
  'LU',
  'LV',
  'MO',
  'MF',
  'MA',
  'MC',
  'MD',
  'MG',
  'MV',
  'MX',
  'MH',
  'MK',
  'ML',
  'MT',
  'MM',
  'ME',
  'MN',
  'MP',
  'MZ',
  'MR',
  'MS',
  'MQ',
  'MU',
  'MW',
  'MY',
  'YT',
  'NA',
  'NC',
  'NE',
  'NF',
  'NG',
  'NI',
  'NU',
  'NL',
  'NO',
  'NP',
  'NR',
  'NZ',
  'OM',
  'PK',
  'PA',
  'PN',
  'PE',
  'PH',
  'PW',
  'PG',
  'PL',
  'PR',
  'KP',
  'PT',
  'PY',
  'PS',
  'PF',
  'QA',
  'RE',
  'RO',
  'RU',
  'RW',
  'SA',
  'SD',
  'SN',
  'SG',
  'GS',
  'SH',
  'SJ',
  'SB',
  'SL',
  'SV',
  'SM',
  'SO',
  'PM',
  'RS',
  'SS',
  'ST',
  'SR',
  'SK',
  'SI',
  'SE',
  'SZ',
  'SX',
  'SC',
  'SY',
  'TC',
  'TD',
  'TG',
  'TH',
  'TJ',
  'TK',
  'TM',
  'TL',
  'TO',
  'TT',
  'TN',
  'TR',
  'TV',
  'TW',
  'TZ',
  'UG',
  'UA',
  'UM',
  'UY',
  'US',
  'UZ',
  'VA',
  'VC',
  'VE',
  'VG',
  'VI',
  'VN',
  'VU',
  'WF',
  'WS',
  'YE',
  'ZA',
  'ZM',
  'ZW',
])

export type CountryCodeEnumSchema = Schema.Schema.Type<typeof CountryCodeEnumSchema>

export const BlankEnumSchema = Schema.Literal('')

export type BlankEnumSchema = Schema.Schema.Type<typeof BlankEnumSchema>

export const DateFormatEnumSchema = Schema.Literals([
  'DD.MM.YYYY',
  'YYYY-MM-DD',
  'DD/MM/YYYY',
  'MM/DD/YYYY',
])

export type DateFormatEnumSchema = Schema.Schema.Type<typeof DateFormatEnumSchema>

export const DistanceUnitsEnumSchema = Schema.Literals(['kilometers', 'miles'])

export type DistanceUnitsEnumSchema = Schema.Schema.Type<typeof DistanceUnitsEnumSchema>

export const FeatureAddressAutosuggestProviderEnumSchema = Schema.Literals([
  'google',
  'heremaps',
  'regio',
  'janaseta',
])

export type FeatureAddressAutosuggestProviderEnumSchema = Schema.Schema.Type<
  typeof FeatureAddressAutosuggestProviderEnumSchema
>

export const LanguageEnumSchema = Schema.Literals([
  'af',
  'ar',
  'ar-dz',
  'ast',
  'az',
  'bg',
  'be',
  'bn',
  'br',
  'bs',
  'ca',
  'cs',
  'cy',
  'da',
  'de',
  'dsb',
  'el',
  'en',
  'en-au',
  'en-gb',
  'eo',
  'es',
  'es-ar',
  'es-co',
  'es-mx',
  'es-ni',
  'es-ve',
  'et',
  'eu',
  'fa',
  'fi',
  'fr',
  'fy',
  'ga',
  'gd',
  'gl',
  'he',
  'hi',
  'hr',
  'hsb',
  'hu',
  'hy',
  'ia',
  'id',
  'ig',
  'io',
  'is',
  'it',
  'ja',
  'ka',
  'kab',
  'kk',
  'km',
  'kn',
  'ko',
  'ky',
  'lb',
  'lt',
  'lv',
  'mk',
  'ml',
  'mn',
  'mr',
  'my',
  'nb',
  'ne',
  'nl',
  'nn',
  'os',
  'pa',
  'pl',
  'pt',
  'pt-br',
  'ro',
  'ru',
  'sk',
  'sl',
  'sq',
  'sr',
  'sr-latn',
  'sv',
  'sw',
  'ta',
  'te',
  'tg',
  'th',
  'tk',
  'tr',
  'tt',
  'udm',
  'uk',
  'ur',
  'uz',
  'vi',
  'zh-hans',
  'zh-hant',
])

export type LanguageEnumSchema = Schema.Schema.Type<typeof LanguageEnumSchema>

export const ObjectiveEnumSchema = Schema.Literals([
  'vehicles',
  'transport_time',
  'completion_time',
])

export type ObjectiveEnumSchema = Schema.Schema.Type<typeof ObjectiveEnumSchema>

export const AccountStateEnumSchema = Schema.Literals([
  'active',
  'deactive',
  'trial_expired',
  'payment_overdue',
])

export type AccountStateEnumSchema = Schema.Schema.Type<typeof AccountStateEnumSchema>

export const TaskExpiryStateEnumSchema = Schema.Literals(['cancelled', 'completed'])

export type TaskExpiryStateEnumSchema = Schema.Schema.Type<typeof TaskExpiryStateEnumSchema>

export const TimeFormatEnumSchema = Schema.Literals(['HH:mm', 'h:mm A'])

export type TimeFormatEnumSchema = Schema.Schema.Type<typeof TimeFormatEnumSchema>

export const TimezoneEnumSchema = Schema.Literals([
  'Africa/Abidjan',
  'Africa/Accra',
  'Africa/Addis_Ababa',
  'Africa/Algiers',
  'Africa/Asmara',
  'Africa/Bamako',
  'Africa/Bangui',
  'Africa/Banjul',
  'Africa/Bissau',
  'Africa/Blantyre',
  'Africa/Brazzaville',
  'Africa/Bujumbura',
  'Africa/Cairo',
  'Africa/Casablanca',
  'Africa/Ceuta',
  'Africa/Conakry',
  'Africa/Dakar',
  'Africa/Dar_es_Salaam',
  'Africa/Djibouti',
  'Africa/Douala',
  'Africa/El_Aaiun',
  'Africa/Freetown',
  'Africa/Gaborone',
  'Africa/Harare',
  'Africa/Johannesburg',
  'Africa/Juba',
  'Africa/Kampala',
  'Africa/Khartoum',
  'Africa/Kigali',
  'Africa/Kinshasa',
  'Africa/Lagos',
  'Africa/Libreville',
  'Africa/Lome',
  'Africa/Luanda',
  'Africa/Lubumbashi',
  'Africa/Lusaka',
  'Africa/Malabo',
  'Africa/Maputo',
  'Africa/Maseru',
  'Africa/Mbabane',
  'Africa/Mogadishu',
  'Africa/Monrovia',
  'Africa/Nairobi',
  'Africa/Ndjamena',
  'Africa/Niamey',
  'Africa/Nouakchott',
  'Africa/Ouagadougou',
  'Africa/Porto-Novo',
  'Africa/Sao_Tome',
  'Africa/Tripoli',
  'Africa/Tunis',
  'Africa/Windhoek',
  'America/Adak',
  'America/Anchorage',
  'America/Anguilla',
  'America/Antigua',
  'America/Araguaina',
  'America/Argentina/Buenos_Aires',
  'America/Argentina/Catamarca',
  'America/Argentina/Cordoba',
  'America/Argentina/Jujuy',
  'America/Argentina/La_Rioja',
  'America/Argentina/Mendoza',
  'America/Argentina/Rio_Gallegos',
  'America/Argentina/Salta',
  'America/Argentina/San_Juan',
  'America/Argentina/San_Luis',
  'America/Argentina/Tucuman',
  'America/Argentina/Ushuaia',
  'America/Aruba',
  'America/Asuncion',
  'America/Atikokan',
  'America/Bahia',
  'America/Bahia_Banderas',
  'America/Barbados',
  'America/Belem',
  'America/Belize',
  'America/Blanc-Sablon',
  'America/Boa_Vista',
  'America/Bogota',
  'America/Boise',
  'America/Cambridge_Bay',
  'America/Campo_Grande',
  'America/Cancun',
  'America/Caracas',
  'America/Cayenne',
  'America/Cayman',
  'America/Chicago',
  'America/Chihuahua',
  'America/Costa_Rica',
  'America/Creston',
  'America/Cuiaba',
  'America/Curacao',
  'America/Danmarkshavn',
  'America/Dawson',
  'America/Dawson_Creek',
  'America/Denver',
  'America/Detroit',
  'America/Dominica',
  'America/Edmonton',
  'America/Eirunepe',
  'America/El_Salvador',
  'America/Fort_Nelson',
  'America/Fortaleza',
  'America/Glace_Bay',
  'America/Goose_Bay',
  'America/Grand_Turk',
  'America/Grenada',
  'America/Guadeloupe',
  'America/Guatemala',
  'America/Guayaquil',
  'America/Guyana',
  'America/Halifax',
  'America/Havana',
  'America/Hermosillo',
  'America/Indiana/Indianapolis',
  'America/Indiana/Knox',
  'America/Indiana/Marengo',
  'America/Indiana/Petersburg',
  'America/Indiana/Tell_City',
  'America/Indiana/Vevay',
  'America/Indiana/Vincennes',
  'America/Indiana/Winamac',
  'America/Inuvik',
  'America/Iqaluit',
  'America/Jamaica',
  'America/Juneau',
  'America/Kentucky/Louisville',
  'America/Kentucky/Monticello',
  'America/Kralendijk',
  'America/La_Paz',
  'America/Lima',
  'America/Los_Angeles',
  'America/Lower_Princes',
  'America/Maceio',
  'America/Managua',
  'America/Manaus',
  'America/Marigot',
  'America/Martinique',
  'America/Matamoros',
  'America/Mazatlan',
  'America/Menominee',
  'America/Merida',
  'America/Metlakatla',
  'America/Mexico_City',
  'America/Miquelon',
  'America/Moncton',
  'America/Monterrey',
  'America/Montevideo',
  'America/Montserrat',
  'America/Nassau',
  'America/New_York',
  'America/Nipigon',
  'America/Nome',
  'America/Noronha',
  'America/North_Dakota/Beulah',
  'America/North_Dakota/Center',
  'America/North_Dakota/New_Salem',
  'America/Nuuk',
  'America/Ojinaga',
  'America/Panama',
  'America/Pangnirtung',
  'America/Paramaribo',
  'America/Phoenix',
  'America/Port-au-Prince',
  'America/Port_of_Spain',
  'America/Porto_Velho',
  'America/Puerto_Rico',
  'America/Punta_Arenas',
  'America/Rainy_River',
  'America/Rankin_Inlet',
  'America/Recife',
  'America/Regina',
  'America/Resolute',
  'America/Rio_Branco',
  'America/Santarem',
  'America/Santiago',
  'America/Santo_Domingo',
  'America/Sao_Paulo',
  'America/Scoresbysund',
  'America/Sitka',
  'America/St_Barthelemy',
  'America/St_Johns',
  'America/St_Kitts',
  'America/St_Lucia',
  'America/St_Thomas',
  'America/St_Vincent',
  'America/Swift_Current',
  'America/Tegucigalpa',
  'America/Thule',
  'America/Thunder_Bay',
  'America/Tijuana',
  'America/Toronto',
  'America/Tortola',
  'America/Vancouver',
  'America/Whitehorse',
  'America/Winnipeg',
  'America/Yakutat',
  'America/Yellowknife',
  'Antarctica/Casey',
  'Antarctica/Davis',
  'Antarctica/DumontDUrville',
  'Antarctica/Macquarie',
  'Antarctica/Mawson',
  'Antarctica/McMurdo',
  'Antarctica/Palmer',
  'Antarctica/Rothera',
  'Antarctica/Syowa',
  'Antarctica/Troll',
  'Antarctica/Vostok',
  'Arctic/Longyearbyen',
  'Asia/Aden',
  'Asia/Almaty',
  'Asia/Amman',
  'Asia/Anadyr',
  'Asia/Aqtau',
  'Asia/Aqtobe',
  'Asia/Ashgabat',
  'Asia/Atyrau',
  'Asia/Baghdad',
  'Asia/Bahrain',
  'Asia/Baku',
  'Asia/Bangkok',
  'Asia/Barnaul',
  'Asia/Beirut',
  'Asia/Bishkek',
  'Asia/Brunei',
  'Asia/Chita',
  'Asia/Choibalsan',
  'Asia/Colombo',
  'Asia/Damascus',
  'Asia/Dhaka',
  'Asia/Dili',
  'Asia/Dubai',
  'Asia/Dushanbe',
  'Asia/Famagusta',
  'Asia/Gaza',
  'Asia/Hebron',
  'Asia/Ho_Chi_Minh',
  'Asia/Hong_Kong',
  'Asia/Hovd',
  'Asia/Irkutsk',
  'Asia/Jakarta',
  'Asia/Jayapura',
  'Asia/Jerusalem',
  'Asia/Kabul',
  'Asia/Kamchatka',
  'Asia/Karachi',
  'Asia/Kathmandu',
  'Asia/Khandyga',
  'Asia/Kolkata',
  'Asia/Krasnoyarsk',
  'Asia/Kuala_Lumpur',
  'Asia/Kuching',
  'Asia/Kuwait',
  'Asia/Macau',
  'Asia/Magadan',
  'Asia/Makassar',
  'Asia/Manila',
  'Asia/Muscat',
  'Asia/Nicosia',
  'Asia/Novokuznetsk',
  'Asia/Novosibirsk',
  'Asia/Omsk',
  'Asia/Oral',
  'Asia/Phnom_Penh',
  'Asia/Pontianak',
  'Asia/Pyongyang',
  'Asia/Qatar',
  'Asia/Qostanay',
  'Asia/Qyzylorda',
  'Asia/Riyadh',
  'Asia/Sakhalin',
  'Asia/Samarkand',
  'Asia/Seoul',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Asia/Srednekolymsk',
  'Asia/Taipei',
  'Asia/Tashkent',
  'Asia/Tbilisi',
  'Asia/Tehran',
  'Asia/Thimphu',
  'Asia/Tokyo',
  'Asia/Tomsk',
  'Asia/Ulaanbaatar',
  'Asia/Urumqi',
  'Asia/Ust-Nera',
  'Asia/Vientiane',
  'Asia/Vladivostok',
  'Asia/Yakutsk',
  'Asia/Yangon',
  'Asia/Yekaterinburg',
  'Asia/Yerevan',
  'Atlantic/Azores',
  'Atlantic/Bermuda',
  'Atlantic/Canary',
  'Atlantic/Cape_Verde',
  'Atlantic/Faroe',
  'Atlantic/Madeira',
  'Atlantic/Reykjavik',
  'Atlantic/South_Georgia',
  'Atlantic/St_Helena',
  'Atlantic/Stanley',
  'Australia/Adelaide',
  'Australia/Brisbane',
  'Australia/Broken_Hill',
  'Australia/Darwin',
  'Australia/Eucla',
  'Australia/Hobart',
  'Australia/Lindeman',
  'Australia/Lord_Howe',
  'Australia/Melbourne',
  'Australia/Perth',
  'Australia/Sydney',
  'Canada/Atlantic',
  'Canada/Central',
  'Canada/Eastern',
  'Canada/Mountain',
  'Canada/Newfoundland',
  'Canada/Pacific',
  'Europe/Amsterdam',
  'Europe/Andorra',
  'Europe/Astrakhan',
  'Europe/Athens',
  'Europe/Belgrade',
  'Europe/Berlin',
  'Europe/Bratislava',
  'Europe/Brussels',
  'Europe/Bucharest',
  'Europe/Budapest',
  'Europe/Busingen',
  'Europe/Chisinau',
  'Europe/Copenhagen',
  'Europe/Dublin',
  'Europe/Gibraltar',
  'Europe/Guernsey',
  'Europe/Helsinki',
  'Europe/Isle_of_Man',
  'Europe/Istanbul',
  'Europe/Jersey',
  'Europe/Kaliningrad',
  'Europe/Kiev',
  'Europe/Kirov',
  'Europe/Lisbon',
  'Europe/Ljubljana',
  'Europe/London',
  'Europe/Luxembourg',
  'Europe/Madrid',
  'Europe/Malta',
  'Europe/Mariehamn',
  'Europe/Minsk',
  'Europe/Monaco',
  'Europe/Moscow',
  'Europe/Oslo',
  'Europe/Paris',
  'Europe/Podgorica',
  'Europe/Prague',
  'Europe/Riga',
  'Europe/Rome',
  'Europe/Samara',
  'Europe/San_Marino',
  'Europe/Sarajevo',
  'Europe/Saratov',
  'Europe/Simferopol',
  'Europe/Skopje',
  'Europe/Sofia',
  'Europe/Stockholm',
  'Europe/Tallinn',
  'Europe/Tirane',
  'Europe/Ulyanovsk',
  'Europe/Uzhgorod',
  'Europe/Vaduz',
  'Europe/Vatican',
  'Europe/Vienna',
  'Europe/Vilnius',
  'Europe/Volgograd',
  'Europe/Warsaw',
  'Europe/Zagreb',
  'Europe/Zaporozhye',
  'Europe/Zurich',
  'GMT',
  'Indian/Antananarivo',
  'Indian/Chagos',
  'Indian/Christmas',
  'Indian/Cocos',
  'Indian/Comoro',
  'Indian/Kerguelen',
  'Indian/Mahe',
  'Indian/Maldives',
  'Indian/Mauritius',
  'Indian/Mayotte',
  'Indian/Reunion',
  'Pacific/Apia',
  'Pacific/Auckland',
  'Pacific/Bougainville',
  'Pacific/Chatham',
  'Pacific/Chuuk',
  'Pacific/Easter',
  'Pacific/Efate',
  'Pacific/Fakaofo',
  'Pacific/Fiji',
  'Pacific/Funafuti',
  'Pacific/Galapagos',
  'Pacific/Gambier',
  'Pacific/Guadalcanal',
  'Pacific/Guam',
  'Pacific/Honolulu',
  'Pacific/Kanton',
  'Pacific/Kiritimati',
  'Pacific/Kosrae',
  'Pacific/Kwajalein',
  'Pacific/Majuro',
  'Pacific/Marquesas',
  'Pacific/Midway',
  'Pacific/Nauru',
  'Pacific/Niue',
  'Pacific/Norfolk',
  'Pacific/Noumea',
  'Pacific/Pago_Pago',
  'Pacific/Palau',
  'Pacific/Pitcairn',
  'Pacific/Pohnpei',
  'Pacific/Port_Moresby',
  'Pacific/Rarotonga',
  'Pacific/Saipan',
  'Pacific/Tahiti',
  'Pacific/Tarawa',
  'Pacific/Tongatapu',
  'Pacific/Wake',
  'Pacific/Wallis',
  'US/Alaska',
  'US/Arizona',
  'US/Central',
  'US/Eastern',
  'US/Hawaii',
  'US/Mountain',
  'US/Pacific',
  'UTC',
])

export type TimezoneEnumSchema = Schema.Schema.Type<typeof TimezoneEnumSchema>

export const Type21dEnumSchema = Schema.Literals(['service', 'delivery'])

export type Type21dEnumSchema = Schema.Schema.Type<typeof Type21dEnumSchema>

export const AccountSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  assignee_proximity_radius: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  auto_assign_max_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How far can a task be auto assigned to a worker in meters?' }),
  ),
  auto_assign_max_tasks: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
  ),
  auto_assign_optimize: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Check the optimizer results before assignment?' }),
  ),
  auto_assign_orders: Schema.optionalKey(Schema.Boolean),
  auto_assign_rotate: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    }),
  ),
  auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
  billing_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  billing_company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  billing_method: AccountBillingMethodEnumSchema.annotate({ readOnly: true }),
  billing_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  billing_vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  calendar_task_template: Schema.String.annotate({ readOnly: true }),
  country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  custom_integration_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({ readOnly: true }),
  dashboard_task_template: Schema.String.annotate({ readOnly: true }),
  dashboard_worker_limit: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  date_format: Schema.optionalKey(DateFormatEnumSchema),
  distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  feature_address_autosuggest_provider: Schema.optionalKey(
    FeatureAddressAutosuggestProviderEnumSchema,
  ),
  feature_app_task_search: Schema.optionalKey(Schema.Boolean),
  feature_change_task_account: Schema.Boolean.annotate({ readOnly: true }),
  feature_document_signing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow choosing documents to sign.' }),
  ),
  feature_geocoding_country_code: CountryCodeEnumSchema.annotate({
    description: 'Limit geocoding to the selected country.',
    readOnly: true,
  }),
  feature_navigation_app_selection: Schema.optionalKey(Schema.Boolean),
  feature_navigation_use_address: Schema.optionalKey(Schema.Boolean),
  feature_show_tutorial: Schema.optionalKey(Schema.Boolean),
  feature_show_unassigned_to_workers: Schema.optionalKey(Schema.Boolean),
  feature_task_accept: Schema.optionalKey(Schema.Boolean),
  feature_task_created_sound: Schema.optionalKey(Schema.Boolean),
  feature_task_reject: Schema.optionalKey(Schema.Boolean),
  feature_tracker_reviews_allowed: Schema.optionalKey(Schema.Boolean),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  language: Schema.optionalKey(LanguageEnumSchema),
  managers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  optimization_objective: Schema.optionalKey(
    ObjectiveEnumSchema.annotate({
      description: 'Specify the default objective for your optimizationions',
    }),
  ),
  optimize_after_create: Schema.optionalKey(Schema.Boolean),
  owner: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  reference_autogenerate: Schema.optionalKey(Schema.Boolean),
  reference_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_offset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  registry_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  review_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  state: AccountStateEnumSchema.annotate({ readOnly: true }),
  stripe_customer_id: Schema.String.annotate({ readOnly: true }),
  stripe_payment_method_id: Schema.String.annotate({
    description: 'Reflects current default payment method. For reference only. ',
    readOnly: true,
  }),
  task_duration: Schema.optionalKey(Schema.Struct({})),
  task_expiry_duration_from_complete_after: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_duration_from_complete_before: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
  time_format: Schema.optionalKey(TimeFormatEnumSchema),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  workers: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type AccountSchema = Schema.Schema.Type<typeof AccountSchema>

export const AccountOwnerChangeSchema = Schema.Struct({
  owner: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type AccountOwnerChangeSchema = Schema.Schema.Type<typeof AccountOwnerChangeSchema>

export const AccountRoleStateEnumSchema = Schema.Literals(['inactive', 'active', 'deleted'])

export type AccountRoleStateEnumSchema = Schema.Schema.Type<typeof AccountRoleStateEnumSchema>

export const VehicleProfileEnumSchema = Schema.Literals([
  'bike',
  'bus',
  'car',
  'foot',
  'scooter',
  'small_truck',
  'truck',
])

export type VehicleProfileEnumSchema = Schema.Schema.Type<typeof VehicleProfileEnumSchema>

export const AccountRoleSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  activated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  display_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.Boolean.annotate({ readOnly: true }),
  is_integration: Schema.optionalKey(Schema.Boolean),
  is_manager: Schema.optionalKey(Schema.Boolean),
  is_on_duty: Schema.Boolean.annotate({ readOnly: true }),
  is_worker: Schema.optionalKey(Schema.Boolean),
  last_time_location: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({ readOnly: true }),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  show_unassigned: Schema.optionalKey(Schema.Boolean),
  signature_image: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  state: AccountRoleStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  vehicle_capacity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  vehicle_profile: Schema.optionalKey(VehicleProfileEnumSchema),
  vehicle_registration_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  vehicle_service_time_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
  vehicle_speed_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
})

export type AccountRoleSchema = Schema.Schema.Type<typeof AccountRoleSchema>

export const AccountRoleActivationSchema = Schema.Struct({
  token: Schema.String.check(Schema.isUUID()).annotate({ writeOnly: true }),
})

export type AccountRoleActivationSchema = Schema.Schema.Type<typeof AccountRoleActivationSchema>

export const AccountRoleTokenSchema = Schema.Struct({
  token: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
})

export type AccountRoleTokenSchema = Schema.Schema.Type<typeof AccountRoleTokenSchema>

export const AccountStripePaymentMethodAttachSchema = Schema.Struct({
  set_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  stripe_customer_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  stripe_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Reflects current default payment method. For reference only. ' }),
})

export type AccountStripePaymentMethodAttachSchema = Schema.Schema.Type<
  typeof AccountStripePaymentMethodAttachSchema
>

export const AccountStripePaymentMethodDetachSchema = Schema.Struct({
  stripe_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Reflects current default payment method. For reference only. ' }),
})

export type AccountStripePaymentMethodDetachSchema = Schema.Schema.Type<
  typeof AccountStripePaymentMethodDetachSchema
>

export const AccountStripePaymentMethodGetSchema = Schema.Struct({
  payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AccountStripePaymentMethodGetSchema = Schema.Schema.Type<
  typeof AccountStripePaymentMethodGetSchema
>

export const AccountStripePaymentMethodSetDefaultSchema = Schema.Struct({
  stripe_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Reflects current default payment method. For reference only. ' }),
})

export type AccountStripePaymentMethodSetDefaultSchema = Schema.Schema.Type<
  typeof AccountStripePaymentMethodSetDefaultSchema
>

export const AccountStripePaymentMethodsSchema = Schema.Struct({
  default_payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ readOnly: true }),
})

export type AccountStripePaymentMethodsSchema = Schema.Schema.Type<
  typeof AccountStripePaymentMethodsSchema
>

export const AccountStripeSetupAttemptGetSchema = Schema.Struct({
  setup_attempt_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AccountStripeSetupAttemptGetSchema = Schema.Schema.Type<
  typeof AccountStripeSetupAttemptGetSchema
>

export const AccountStripeSetupIntentCreateSchema = Schema.Struct({
  payment_method_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AccountStripeSetupIntentCreateSchema = Schema.Schema.Type<
  typeof AccountStripeSetupIntentCreateSchema
>

export const AccountStripeSetupIntentGetSchema = Schema.Struct({
  setup_intent_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
})

export type AccountStripeSetupIntentGetSchema = Schema.Schema.Type<
  typeof AccountStripeSetupIntentGetSchema
>

export const AccountStripeSetupIntentsGetSchema = Schema.Struct({
  payment_method_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
})

export type AccountStripeSetupIntentsGetSchema = Schema.Schema.Type<
  typeof AccountStripeSetupIntentsGetSchema
>

export const AccountUserSchema = Schema.Struct({
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.String.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_on_duty: Schema.Boolean.annotate({ readOnly: true }),
  last_name: Schema.String.annotate({ readOnly: true }),
  phone: Schema.String.annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type AccountUserSchema = Schema.Schema.Type<typeof AccountUserSchema>

export const ActionEnumSchema = Schema.Literals([
  'update',
  'reassign',
  'assign',
  'accept',
  'unaccept',
  'reject',
  'unassign',
  'transit',
  'activate',
  'complete',
  'fail',
  'cancel',
  'assignee_near',
  'assignee_away',
])

export type ActionEnumSchema = Schema.Schema.Type<typeof ActionEnumSchema>

export const AddonSchema = Schema.Struct({
  description: Schema.String,
  icon: Schema.String,
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  price: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  short_description: Schema.String,
  unit: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
})

export type AddonSchema = Schema.Schema.Type<typeof AddonSchema>

export const AppEnumSchema = Schema.Literals(['android', 'ios', 'web'])

export type AppEnumSchema = Schema.Schema.Type<typeof AppEnumSchema>

export const AssigneeProximityEnumSchema = Schema.Literals(['away', 'near'])

export type AssigneeProximityEnumSchema = Schema.Schema.Type<typeof AssigneeProximityEnumSchema>

export const AuthTokenSchema = Schema.Struct({
  password: Schema.String.annotate({ writeOnly: true }),
  token: Schema.String.annotate({ readOnly: true }),
  username: Schema.String.annotate({ writeOnly: true }),
})

export type AuthTokenSchema = Schema.Schema.Type<typeof AuthTokenSchema>

export const AuthenticatedUserCreateSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type AuthenticatedUserCreateSchema = Schema.Schema.Type<typeof AuthenticatedUserCreateSchema>

export const AuthenticatedUserUpdateSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type AuthenticatedUserUpdateSchema = Schema.Schema.Type<typeof AuthenticatedUserUpdateSchema>

export const BraintreeCustomerSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  braintree_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    ),
  ),
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  payment_method_nonce: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 14, {
        expected: 'a string of at most 14 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  vat: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
})

export type BraintreeCustomerSchema = Schema.Schema.Type<typeof BraintreeCustomerSchema>

export const BraintreeTransactionSchema = Schema.Struct({
  amount: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ),
  ),
  customer: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  invoice: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  response: Schema.String.annotate({ readOnly: true }),
  status: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ),
  ),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type BraintreeTransactionSchema = Schema.Schema.Type<typeof BraintreeTransactionSchema>

export const ClientSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  archived: Schema.optionalKey(Schema.Boolean),
  contact_addresses: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    readOnly: true,
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type ClientSchema = Schema.Schema.Type<typeof ClientSchema>

export const ClientRoleSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  client: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether this Client Role should be treated as active.',
    }),
  ),
  is_manager: Schema.optionalKey(Schema.Boolean),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type ClientRoleSchema = Schema.Schema.Type<typeof ClientRoleSchema>

export const ConfigurationDefaultsSchema = Schema.Struct({
  distance_units: Schema.String,
  task_duration: Schema.Struct({}),
})

export type ConfigurationDefaultsSchema = Schema.Schema.Type<typeof ConfigurationDefaultsSchema>

export const LevelEnumSchema = Schema.Literals(['danger', 'warning', 'success'])

export type LevelEnumSchema = Schema.Schema.Type<typeof LevelEnumSchema>

export const ConfigurationNotificationSchema = Schema.Struct({
  level: LevelEnumSchema,
  message: Schema.String,
  open_in_new_window: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  persist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  url: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type ConfigurationNotificationSchema = Schema.Schema.Type<
  typeof ConfigurationNotificationSchema
>

export const ConfigurationSettingsSchema = Schema.Struct({
  date_format: Schema.String,
  task_command_queue_limit: Schema.Struct({}),
  time_format: Schema.String,
})

export type ConfigurationSettingsSchema = Schema.Schema.Type<typeof ConfigurationSettingsSchema>

export const ReadableUserSchema = Schema.Struct({
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  intercom_hash: Schema.String.annotate({ readOnly: true }),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  signature_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type ReadableUserSchema = Schema.Schema.Type<typeof ReadableUserSchema>

export const ConfigurationSerializerV2Schema = Schema.Struct({
  account: AccountSchema.annotate({ readOnly: true }),
  app: AppEnumSchema.annotate({ readOnly: true }),
  auth: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  billing: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  defaults: ConfigurationDefaultsSchema.annotate({ readOnly: true }),
  features: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.String.annotate({ readOnly: true }),
  is_client_role: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  is_staff: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  legacy_views: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  location: LocationSchema.annotate({ readOnly: true }),
  notifications: Schema.Array(ConfigurationNotificationSchema).annotate({ readOnly: true }),
  permissions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  settings: ConfigurationSettingsSchema.annotate({ readOnly: true }),
  templates: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  tracking: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  user: ReadableUserSchema.annotate({ readOnly: true }),
  version: Schema.String.annotate({ readOnly: true }),
})

export type ConfigurationSerializerV2Schema = Schema.Schema.Type<
  typeof ConfigurationSerializerV2Schema
>

export const NestedContactSchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  notes: Schema.optionalKey(Schema.String),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
})

export type NestedContactSchema = Schema.Schema.Type<typeof NestedContactSchema>

export const ContactAddressSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  address: NestedAddressSchema,
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  contact: NestedContactSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_orderer: Schema.optionalKey(Schema.Boolean),
  is_receiver: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type ContactAddressSchema = Schema.Schema.Type<typeof ContactAddressSchema>

export const TasksBackgroundImportStateEnumSchema = Schema.Literals([
  'pending',
  'started',
  'completed',
  'failed',
])

export type TasksBackgroundImportStateEnumSchema = Schema.Schema.Type<
  typeof TasksBackgroundImportStateEnumSchema
>

export const ContactAddressBackgroundImportSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  celery_task_id: Schema.String.annotate({ readOnly: true }),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact_addresses_created: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  contact_addresses_data: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    writeOnly: true,
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  errors: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: TasksBackgroundImportStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type ContactAddressBackgroundImportSchema = Schema.Schema.Type<
  typeof ContactAddressBackgroundImportSchema
>

export const ContactAddressExportSchema = Schema.Struct({
  account__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__apartment_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__formatted_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__google_place_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__house_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__location: LocationSchema,
  address__point_of_interest: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__postal_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__raw_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__street: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__company: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__emails: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  contact__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__phones: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_orderer: Schema.optionalKey(Schema.Boolean),
  is_receiver: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type ContactAddressExportSchema = Schema.Schema.Type<typeof ContactAddressExportSchema>

export const OrderSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  client: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tasks: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type OrderSchema = Schema.Schema.Type<typeof OrderSchema>

export const TaskMetadataSchema = Schema.Struct({
  accepted_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  accepted_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  active_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  active_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  assigned_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  assigned_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  cancelled_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  cancelled_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  completed_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  completed_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  documents_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  events_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  failed_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  failed_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  forms_completed_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  forms_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_accepted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_active_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_assigned_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_cancelled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_task_event_notes: Schema.optionalKey(Schema.String),
  last_transit_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  last_unassigned_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  task_event_notes_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ),
  ),
  transit_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  transit_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  unassigned_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  unassigned_duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TaskMetadataSchema = Schema.Schema.Type<typeof TaskMetadataSchema>

export const TaskCategoryEnumSchema = Schema.Literals([
  'assignment',
  'pick_up',
  'drop_off',
  'warehouse',
])

export type TaskCategoryEnumSchema = Schema.Schema.Type<typeof TaskCategoryEnumSchema>

export const LegacyNestedContactSchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  notes: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
}).annotate({
  description:
    'Support depreciated fields phone and email\n\nwrite to new fields phones[0] and emails[0]',
})

export type LegacyNestedContactSchema = Schema.Schema.Type<typeof LegacyNestedContactSchema>

export const TaskStateEnumSchema = Schema.Literals([
  'unassigned',
  'assigned',
  'accepted',
  'transit',
  'active',
  'completed',
  'failed',
  'cancelled',
])

export type TaskStateEnumSchema = Schema.Schema.Type<typeof TaskStateEnumSchema>

export const LegacyTaskSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: NestedAddressSchema,
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(LegacyNestedContactSchema),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  events: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  is_full_load: Schema.optionalKey(Schema.Boolean),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  order_reference: Schema.String.annotate({ readOnly: true }),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  receiver: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type LegacyTaskSchema = Schema.Schema.Type<typeof LegacyTaskSchema>

export const TimeLocationStateEnumSchema = Schema.Literals(['unknown', 'stopped', 'moving'])

export type TimeLocationStateEnumSchema = Schema.Schema.Type<typeof TimeLocationStateEnumSchema>

export const WorkerFeatureSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  heading: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.String.check(Schema.isUUID()),
  location: LocationSchema,
  model: Schema.String.annotate({ readOnly: true }),
  source: Schema.String.annotate({ readOnly: true }),
  speed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  time_location: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user_name: Schema.String.annotate({ readOnly: true }),
}).annotate({
  description:
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
})

export type WorkerFeatureSchema = Schema.Schema.Type<typeof WorkerFeatureSchema>

export const DashboardSceneSchema = Schema.Struct({
  assigned_task_counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  orders: Schema.Array(OrderSchema),
  task_metadatas: Schema.Array(TaskMetadataSchema),
  tasks: Schema.Array(LegacyTaskSchema),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  worker_features: Schema.Array(WorkerFeatureSchema),
  workers: Schema.Array(AccountUserSchema),
})

export type DashboardSceneSchema = Schema.Schema.Type<typeof DashboardSceneSchema>

export const DeviceSchema = Schema.Struct({
  battery_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  brand: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  build_number: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  device_country: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ),
  ),
  device_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  device_locale: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  free_disk_storage: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-9223372036854775808n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  ios_app_tracking_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  is_charging: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  location_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  manufacturer: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  model: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  motion_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  notification_permission: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  readable_version: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  system_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  system_version: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  timezone: Schema.optionalKey(Schema.Union([TimezoneEnumSchema, BlankEnumSchema])),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  version: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
})

export type DeviceSchema = Schema.Schema.Type<typeof DeviceSchema>

export const SourceEnumSchema = Schema.Literals(['web', 'mobile', 'integration'])

export type SourceEnumSchema = Schema.Schema.Type<typeof SourceEnumSchema>

export const NullEnumSchema = Schema.Null

export type NullEnumSchema = Schema.Schema.Type<typeof NullEnumSchema>

export const DocumentSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  file: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file_name: Schema.String.annotate({ readOnly: true }),
  file_upload: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  mimetype: Schema.String.annotate({ readOnly: true }),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  task: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  thumbnail: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  visible_to_client: Schema.optionalKey(Schema.Boolean),
  visible_to_worker: Schema.optionalKey(Schema.Boolean),
})

export type DocumentSchema = Schema.Schema.Type<typeof DocumentSchema>

export const DocumentDeleteActionSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  documents: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type DocumentDeleteActionSchema = Schema.Schema.Type<typeof DocumentDeleteActionSchema>

export const EmailStateEnumSchema = Schema.Literals([
  'queued',
  'over_quota',
  'sent',
  'failed',
  'received',
])

export type EmailStateEnumSchema = Schema.Schema.Type<typeof EmailStateEnumSchema>

export const EmailSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  from_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.String,
  notification: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  reply_to_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  sender: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  sent_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: EmailStateEnumSchema.annotate({ readOnly: true }),
  subject: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  to_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type EmailSchema = Schema.Schema.Type<typeof EmailSchema>

export const EventEnumSchema = Schema.Literals([
  'create',
  'assign',
  'unassign',
  'reject',
  'accept',
  'unaccept',
  'transit',
  'activate',
  'complete',
  'fail',
  'cancel',
  'assignee_near',
  'assignee_away',
  'updated',
])

export type EventEnumSchema = Schema.Schema.Type<typeof EventEnumSchema>

export const ExportModelEnumSchema = Schema.Literal('tasks')

export type ExportModelEnumSchema = Schema.Schema.Type<typeof ExportModelEnumSchema>

export const FormatEnumSchema = Schema.Literals(['json', 'xlsx'])

export type FormatEnumSchema = Schema.Schema.Type<typeof FormatEnumSchema>

export const ExportSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  export_model: ExportModelEnumSchema,
  field_names: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  format: FormatEnumSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type ExportSchema = Schema.Schema.Type<typeof ExportSchema>

export const FieldEnumSchema = Schema.Literals(['state', 'assignee_proximity'])

export type FieldEnumSchema = Schema.Schema.Type<typeof FieldEnumSchema>

export const FormRuleSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  edit_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.optionalKey(Schema.Boolean),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  pdf_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  rules: Schema.Record(Schema.String, Schema.Unknown),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  view_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
})

export type FormRuleSchema = Schema.Schema.Type<typeof FormRuleSchema>

export const ImportMappingLineSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  from_field: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  to_field: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
})

export type ImportMappingLineSchema = Schema.Schema.Type<typeof ImportMappingLineSchema>

export const ImportMappingSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  field_names: Schema.Array(Schema.String).annotate({ writeOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  lines: Schema.Array(ImportMappingLineSchema),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type ImportMappingSchema = Schema.Schema.Type<typeof ImportMappingSchema>

export const IntegrationRequestSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  notes: Schema.optionalKey(Schema.String),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type IntegrationRequestSchema = Schema.Schema.Type<typeof IntegrationRequestSchema>

export const InvoiceAccountSchema = Schema.Struct({
  billing_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  billing_reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  billing_vat: Schema.optionalKey(Schema.Boolean),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  registry_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
})

export type InvoiceAccountSchema = Schema.Schema.Type<typeof InvoiceAccountSchema>

export const InvoiceBillingMethodEnumSchema = Schema.Literals(['braintree', 'invoice', 'stripe'])

export type InvoiceBillingMethodEnumSchema = Schema.Schema.Type<
  typeof InvoiceBillingMethodEnumSchema
>

export const InvoiceItemSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  invoice: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  quantity: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,4})?$/)),
  total: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  unit_price: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type InvoiceItemSchema = Schema.Schema.Type<typeof InvoiceItemSchema>

export const InvoiceStateEnumSchema = Schema.Literals([
  'draft',
  'confirmed',
  'overdue',
  'paid',
  'cancelled',
])

export type InvoiceStateEnumSchema = Schema.Schema.Type<typeof InvoiceStateEnumSchema>

export const InvoiceSchema = Schema.Struct({
  account: InvoiceAccountSchema.annotate({ readOnly: true }),
  billing_method: InvoiceBillingMethodEnumSchema.annotate({ readOnly: true }),
  confirmed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  confirmed_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  currency: Schema.String.annotate({ readOnly: true }),
  due_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  items: Schema.Array(InvoiceItemSchema).annotate({ readOnly: true }),
  paid_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  period: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({ description: 'Indicates what period the price was calculated for', readOnly: true }),
  pricing: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  state: InvoiceStateEnumSchema.annotate({ readOnly: true }),
  total_no_vat: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  total_vat: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  total_with_vat: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  vat: Schema.Boolean.annotate({ readOnly: true }),
})

export type InvoiceSchema = Schema.Schema.Type<typeof InvoiceSchema>

export const ValueTypeEnumSchema = Schema.Literals(['string', 'integer', 'decimal', 'choice'])

export type ValueTypeEnumSchema = Schema.Schema.Type<typeof ValueTypeEnumSchema>

export const MetafieldSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  choices: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  choices_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  field_name: Schema.String.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_editable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Editable by manager' })),
  is_editable_assignee: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Editable by assignee' }),
  ),
  is_persistent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Metadata, that will be copied to on recurrence.' }),
  ),
  is_required: Schema.optionalKey(Schema.Boolean),
  is_searchable: Schema.optionalKey(Schema.Boolean),
  key: Schema.String.check(
    Schema.isPattern(/[a-z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  namespace: Schema.String.check(
    Schema.isPattern(/[a-z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('gsmtasks'))),
  ordering: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  show_in_detail_view: Schema.optionalKey(Schema.Boolean),
  show_in_list_view: Schema.optionalKey(Schema.Boolean),
  show_in_mobile_app: Schema.optionalKey(Schema.Boolean),
  show_in_pod: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_assignment: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_drop_off: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_pick_up: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  value_type: Schema.optionalKey(ValueTypeEnumSchema),
})

export type MetafieldSchema = Schema.Schema.Type<typeof MetafieldSchema>

export const MethodEnumSchema = Schema.Literals(['app', 'email', 'sms'])

export type MethodEnumSchema = Schema.Schema.Type<typeof MethodEnumSchema>

export const ModeEnumSchema = Schema.Literals(['online', 'offline'])

export type ModeEnumSchema = Schema.Schema.Type<typeof ModeEnumSchema>

export const RecipientEnumSchema = Schema.Literals([
  'account',
  'assignee',
  'orderer',
  'contact',
  'client',
])

export type RecipientEnumSchema = Schema.Schema.Type<typeof RecipientEnumSchema>

export const NotificationSchema = Schema.Struct({
  add_tracking_link: Schema.optionalKey(Schema.Boolean),
  assignee_proximity: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  emails: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
    ),
  ),
  event: Schema.optionalKey(
    Schema.NullOr(Schema.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.optionalKey(Schema.String),
  method: MethodEnumSchema.annotate({ readOnly: true }),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  recipient: Schema.optionalKey(
    Schema.NullOr(Schema.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  sent_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  sms_count: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  template: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  via_app: Schema.Boolean.annotate({ readOnly: true }),
  via_email: Schema.Boolean.annotate({ readOnly: true }),
  via_sms: Schema.Boolean.annotate({ readOnly: true }),
})

export type NotificationSchema = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationTemplateSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  email_reply_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  event: Schema.optionalKey(Schema.Union([EventEnumSchema, BlankEnumSchema])),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.optionalKey(Schema.Boolean),
  message: Schema.String,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  recipient: Schema.optionalKey(
    Schema.NullOr(Schema.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  scheduled_time_change: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(Schema.Union([TaskStateEnumSchema, BlankEnumSchema])),
  task_category: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  via_app: Schema.optionalKey(Schema.Boolean),
  via_email: Schema.optionalKey(Schema.Boolean),
  via_sms: Schema.optionalKey(Schema.Boolean),
})

export type NotificationTemplateSchema = Schema.Schema.Type<typeof NotificationTemplateSchema>

export const OnDutySchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type OnDutySchema = Schema.Schema.Type<typeof OnDutySchema>

export const PublicUserSchema = Schema.Struct({
  display_name: Schema.String.annotate({ readOnly: true }),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type PublicUserSchema = Schema.Schema.Type<typeof PublicUserSchema>

export const OrderListSceneSchema = Schema.Struct({
  assignees: Schema.Array(PublicUserSchema),
  clients: Schema.Array(ClientSchema),
  orders: Schema.Array(OrderSchema),
  tasks: Schema.Array(LegacyTaskSchema),
})

export type OrderListSceneSchema = Schema.Schema.Type<typeof OrderListSceneSchema>

export const TaskSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: Schema.optionalKey(NestedAddressSchema),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  barcodes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(NestedContactSchema),
  contact_address: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  contact_address_external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
  ),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  trackers: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TaskSerializerV2Schema = Schema.Schema.Type<typeof TaskSerializerV2Schema>

export const OrderSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  orderer: Schema.optionalKey(NestedContactSchema),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  tasks_data: Schema.optionalKey(
    Schema.Array(TaskSerializerV2Schema).annotate({ writeOnly: true }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type OrderSerializerV2Schema = Schema.Schema.Type<typeof OrderSerializerV2Schema>

export const PaginatedAccountListSchema = Schema.Array(AccountSchema)

export type PaginatedAccountListSchema = Schema.Schema.Type<typeof PaginatedAccountListSchema>

export const PaginatedAccountRoleListSchema = Schema.Array(AccountRoleSchema)

export type PaginatedAccountRoleListSchema = Schema.Schema.Type<
  typeof PaginatedAccountRoleListSchema
>

export const PaginatedAddonListSchema = Schema.Array(AddonSchema)

export type PaginatedAddonListSchema = Schema.Schema.Type<typeof PaginatedAddonListSchema>

export const PaginatedBraintreeCustomerListSchema = Schema.Array(BraintreeCustomerSchema)

export type PaginatedBraintreeCustomerListSchema = Schema.Schema.Type<
  typeof PaginatedBraintreeCustomerListSchema
>

export const PaginatedBraintreeTransactionListSchema = Schema.Array(BraintreeTransactionSchema)

export type PaginatedBraintreeTransactionListSchema = Schema.Schema.Type<
  typeof PaginatedBraintreeTransactionListSchema
>

export const PaginatedClientListSchema = Schema.Array(ClientSchema)

export type PaginatedClientListSchema = Schema.Schema.Type<typeof PaginatedClientListSchema>

export const PaginatedClientRoleListSchema = Schema.Array(ClientRoleSchema)

export type PaginatedClientRoleListSchema = Schema.Schema.Type<typeof PaginatedClientRoleListSchema>

export const PaginatedConfigurationSerializerV2ListSchema = Schema.Array(
  ConfigurationSerializerV2Schema,
)

export type PaginatedConfigurationSerializerV2ListSchema = Schema.Schema.Type<
  typeof PaginatedConfigurationSerializerV2ListSchema
>

export const PaginatedContactAddressBackgroundImportListSchema = Schema.Array(
  ContactAddressBackgroundImportSchema,
)

export type PaginatedContactAddressBackgroundImportListSchema = Schema.Schema.Type<
  typeof PaginatedContactAddressBackgroundImportListSchema
>

export const PaginatedContactAddressExportListSchema = Schema.Array(ContactAddressExportSchema)

export type PaginatedContactAddressExportListSchema = Schema.Schema.Type<
  typeof PaginatedContactAddressExportListSchema
>

export const PaginatedContactAddressListSchema = Schema.Array(ContactAddressSchema)

export type PaginatedContactAddressListSchema = Schema.Schema.Type<
  typeof PaginatedContactAddressListSchema
>

export const PaginatedDashboardSceneListSchema = Schema.Array(DashboardSceneSchema)

export type PaginatedDashboardSceneListSchema = Schema.Schema.Type<
  typeof PaginatedDashboardSceneListSchema
>

export const PaginatedDeviceListSchema = Schema.Array(DeviceSchema)

export type PaginatedDeviceListSchema = Schema.Schema.Type<typeof PaginatedDeviceListSchema>

export const PaginatedDocumentListSchema = Schema.Array(DocumentSchema)

export type PaginatedDocumentListSchema = Schema.Schema.Type<typeof PaginatedDocumentListSchema>

export const PaginatedEmailListSchema = Schema.Array(EmailSchema)

export type PaginatedEmailListSchema = Schema.Schema.Type<typeof PaginatedEmailListSchema>

export const PaginatedExportListSchema = Schema.Array(ExportSchema)

export type PaginatedExportListSchema = Schema.Schema.Type<typeof PaginatedExportListSchema>

export const PaginatedFormRuleListSchema = Schema.Array(FormRuleSchema)

export type PaginatedFormRuleListSchema = Schema.Schema.Type<typeof PaginatedFormRuleListSchema>

export const PaginatedImportMappingListSchema = Schema.Array(ImportMappingSchema)

export type PaginatedImportMappingListSchema = Schema.Schema.Type<
  typeof PaginatedImportMappingListSchema
>

export const PaginatedInvoiceListSchema = Schema.Array(InvoiceSchema)

export type PaginatedInvoiceListSchema = Schema.Schema.Type<typeof PaginatedInvoiceListSchema>

export const PaginatedMetafieldListSchema = Schema.Array(MetafieldSchema)

export type PaginatedMetafieldListSchema = Schema.Schema.Type<typeof PaginatedMetafieldListSchema>

export const PaginatedNotificationListSchema = Schema.Array(NotificationSchema)

export type PaginatedNotificationListSchema = Schema.Schema.Type<
  typeof PaginatedNotificationListSchema
>

export const PaginatedNotificationTemplateListSchema = Schema.Array(NotificationTemplateSchema)

export type PaginatedNotificationTemplateListSchema = Schema.Schema.Type<
  typeof PaginatedNotificationTemplateListSchema
>

export const PaginatedOrderListSceneListSchema = Schema.Array(OrderListSceneSchema)

export type PaginatedOrderListSceneListSchema = Schema.Schema.Type<
  typeof PaginatedOrderListSceneListSchema
>

export const PaginatedOrderSerializerV2ListSchema = Schema.Array(OrderSerializerV2Schema)

export type PaginatedOrderSerializerV2ListSchema = Schema.Schema.Type<
  typeof PaginatedOrderSerializerV2ListSchema
>

export const PushNotificationStateEnumSchema = Schema.Literals([
  'queued',
  'pending',
  'failed',
  'sent',
])

export type PushNotificationStateEnumSchema = Schema.Schema.Type<
  typeof PushNotificationStateEnumSchema
>

export const PushNotificationSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event: Schema.optionalKey(
    Schema.NullOr(Schema.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  external_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.String,
  notification: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  pending_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  recipient: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  sent_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: PushNotificationStateEnumSchema.annotate({ readOnly: true }),
  subject: Schema.optionalKey(Schema.String),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type PushNotificationSchema = Schema.Schema.Type<typeof PushNotificationSchema>

export const PaginatedPushNotificationListSchema = Schema.Array(PushNotificationSchema)

export type PaginatedPushNotificationListSchema = Schema.Schema.Type<
  typeof PaginatedPushNotificationListSchema
>

export const RecurrenceSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  last_recurred_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  last_scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  next_scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  order: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  rrule: Schema.String,
  tasks_data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type RecurrenceSchema = Schema.Schema.Type<typeof RecurrenceSchema>

export const PaginatedRecurrenceListSchema = Schema.Array(RecurrenceSchema)

export type PaginatedRecurrenceListSchema = Schema.Schema.Type<typeof PaginatedRecurrenceListSchema>

export const TaskSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: NestedAddressSchema,
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(NestedContactSchema),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  events: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  is_full_load: Schema.optionalKey(Schema.Boolean),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  order_reference: Schema.String.annotate({ readOnly: true }),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  receiver: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TaskSchema = Schema.Schema.Type<typeof TaskSchema>

export const RecurrenceListSceneSchema = Schema.Struct({
  assignees: Schema.Array(ReadableUserSchema),
  clients: Schema.Array(ClientSchema),
  orders: Schema.Array(OrderSchema),
  recurrences: Schema.Array(RecurrenceSchema),
  tasks: Schema.Array(TaskSchema),
})

export type RecurrenceListSceneSchema = Schema.Schema.Type<typeof RecurrenceListSceneSchema>

export const PaginatedRecurrenceListSceneListSchema = Schema.Array(RecurrenceListSceneSchema)

export type PaginatedRecurrenceListSceneListSchema = Schema.Schema.Type<
  typeof PaginatedRecurrenceListSceneListSchema
>

export const ReviewSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  last_assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  last_task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  rating: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ),
  tracker: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type ReviewSchema = Schema.Schema.Type<typeof ReviewSchema>

export const PaginatedReviewListSchema = Schema.Array(ReviewSchema)

export type PaginatedReviewListSchema = Schema.Schema.Type<typeof PaginatedReviewListSchema>

export const RouteSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  description: Schema.optionalKey(Schema.String),
  end_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  end_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  start_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  start_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type RouteSchema = Schema.Schema.Type<typeof RouteSchema>

export const PaginatedRouteListSchema = Schema.Array(RouteSchema)

export type PaginatedRouteListSchema = Schema.Schema.Type<typeof PaginatedRouteListSchema>

export const RouteOptimizationSerializerV2StateEnumSchema = Schema.Literals([
  'pending',
  'started',
  'ready',
  'completed',
  'over_quota',
  'failed',
])

export type RouteOptimizationSerializerV2StateEnumSchema = Schema.Schema.Type<
  typeof RouteOptimizationSerializerV2StateEnumSchema
>

export const RouteOptimizationSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignees: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  commit: Schema.optionalKey(Schema.Boolean),
  commited_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  end_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  errors: Schema.String.annotate({ readOnly: true }),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  objective: Schema.optionalKey(Schema.NullOr(Schema.Union([ObjectiveEnumSchema, NullEnumSchema]))),
  ready_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  scheduled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  start_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  start_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: RouteOptimizationSerializerV2StateEnumSchema.annotate({ readOnly: true }),
  tasks: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  total_distance: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  total_duration: Schema.Struct({}).annotate({ readOnly: true }),
  unassign_not_optimal: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type RouteOptimizationSerializerV2Schema = Schema.Schema.Type<
  typeof RouteOptimizationSerializerV2Schema
>

export const PaginatedRouteOptimizationSerializerV2ListSchema = Schema.Array(
  RouteOptimizationSerializerV2Schema,
)

export type PaginatedRouteOptimizationSerializerV2ListSchema = Schema.Schema.Type<
  typeof PaginatedRouteOptimizationSerializerV2ListSchema
>

export const S3FileUploadSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ writeOnly: true }),
  file_type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ writeOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  s3_signature: Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    readOnly: true,
  }),
  source: Schema.optionalKey(
    Schema.NullOr(Schema.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({
  description:
    'Saves either a file or file_url.\nin case S3 is used, it requires file name and file type and after save returns an upload url and saves the url.\n\nThis serializer can not be used in other serializers if Amazon S3 upload is used.',
})

export type S3FileUploadSchema = Schema.Schema.Type<typeof S3FileUploadSchema>

export const PaginatedS3FileUploadListSchema = Schema.Array(S3FileUploadSchema)

export type PaginatedS3FileUploadListSchema = Schema.Schema.Type<
  typeof PaginatedS3FileUploadListSchema
>

export const SMSSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  alphanumeric_sender_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  notification: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  phone: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  segments_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  sender: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  sent_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: EmailStateEnumSchema.annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type SMSSchema = Schema.Schema.Type<typeof SMSSchema>

export const PaginatedSMSListSchema = Schema.Array(SMSSchema)

export type PaginatedSMSListSchema = Schema.Schema.Type<typeof PaginatedSMSListSchema>

export const SignatureSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  file: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  file_name: Schema.String.annotate({ readOnly: true }),
  file_upload: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    writeOnly: true,
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  mimetype: Schema.String.annotate({ readOnly: true }),
  signer: NestedContactSchema,
  source: Schema.optionalKey(
    Schema.NullOr(Schema.Union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  thumbnail: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type SignatureSchema = Schema.Schema.Type<typeof SignatureSchema>

export const PaginatedSignatureListSchema = Schema.Array(SignatureSchema)

export type PaginatedSignatureListSchema = Schema.Schema.Type<typeof PaginatedSignatureListSchema>

export const StripePaymentStateEnumSchema = Schema.Literals([
  'draft',
  'failed',
  'saved',
  'settled',
  'rejected',
  'retried',
  'cancelled',
])

export type StripePaymentStateEnumSchema = Schema.Schema.Type<typeof StripePaymentStateEnumSchema>

export const StripeStateEnumSchema = Schema.Literals([
  'requires_payment_method',
  'requires_confirmation',
  'requires_capture',
  'requires_action',
  'processing',
  'succeeded',
  'canceled',
])

export type StripeStateEnumSchema = Schema.Schema.Type<typeof StripeStateEnumSchema>

export const StripePaymentSchema = Schema.Struct({
  amount: Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
  billable_account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  invoice: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  response: Schema.optionalKey(Schema.NullOr(Schema.String)),
  state: Schema.optionalKey(StripePaymentStateEnumSchema),
  stripe_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    ),
  ),
  stripe_state: Schema.optionalKey(
    Schema.NullOr(Schema.Union([StripeStateEnumSchema, NullEnumSchema])),
  ),
  timestamp: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type StripePaymentSchema = Schema.Schema.Type<typeof StripePaymentSchema>

export const PaginatedStripePaymentListSchema = Schema.Array(StripePaymentSchema)

export type PaginatedStripePaymentListSchema = Schema.Schema.Type<
  typeof PaginatedStripePaymentListSchema
>

export const TaskAddressFeatureSchema = Schema.Struct({
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  formatted_address: Schema.String.annotate({ readOnly: true }),
  geometry: LocationSchema,
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  model: Schema.String.annotate({ readOnly: true }),
  state: Schema.optionalKey(TaskStateEnumSchema),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({
  description:
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
})

export type TaskAddressFeatureSchema = Schema.Schema.Type<typeof TaskAddressFeatureSchema>

export const PaginatedTaskAddressFeatureListSchema = Schema.Array(TaskAddressFeatureSchema)

export type PaginatedTaskAddressFeatureListSchema = Schema.Schema.Type<
  typeof PaginatedTaskAddressFeatureListSchema
>

export const TaskCommandStateEnumSchema = Schema.Literals(['pending', 'accepted', 'rejected'])

export type TaskCommandStateEnumSchema = Schema.Schema.Type<typeof TaskCommandStateEnumSchema>

export const TaskCommandTaskDataSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(253402300799)),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TaskCommandTaskDataSchema = Schema.Schema.Type<typeof TaskCommandTaskDataSchema>

export const TaskCommandSchema = Schema.Struct({
  accepted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  action: ActionEnumSchema,
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  error_message: Schema.optionalKey(Schema.String),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Task command notes' })),
  rejected_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  state: Schema.optionalKey(TaskCommandStateEnumSchema),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  task_data: Schema.optionalKey(TaskCommandTaskDataSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TaskCommandSchema = Schema.Schema.Type<typeof TaskCommandSchema>

export const PaginatedTaskCommandListSchema = Schema.Array(TaskCommandSchema)

export type PaginatedTaskCommandListSchema = Schema.Schema.Type<
  typeof PaginatedTaskCommandListSchema
>

export const TaskEventTransitionStatesEnumSchema = Schema.Literals([
  'unassigned',
  'assigned',
  'accepted',
  'transit',
  'active',
  'completed',
  'failed',
  'cancelled',
  'away',
  'near',
])

export type TaskEventTransitionStatesEnumSchema = Schema.Schema.Type<
  typeof TaskEventTransitionStatesEnumSchema
>

export const TaskEventTaskSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  address: Schema.optionalKey(NestedAddressSchema),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  barcodes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  cancelled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  contact: Schema.optionalKey(NestedContactSchema),
  contact_address: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  contact_address_external_id: Schema.NullOr(Schema.String).annotate({ readOnly: true }),
  counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  orderer_name: Schema.String.annotate({ readOnly: true }),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: TaskStateEnumSchema.annotate({ readOnly: true }),
  trackers: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TaskEventTaskSchema = Schema.Schema.Type<typeof TaskEventTaskSchema>

export const TaskEventSerializerV2Schema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  event: EventEnumSchema.annotate({ readOnly: true }),
  field: Schema.Union([FieldEnumSchema, BlankEnumSchema]).annotate({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Event notes' })),
  task: TaskEventTaskSchema,
  task_command: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  to_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TaskEventSerializerV2Schema = Schema.Schema.Type<typeof TaskEventSerializerV2Schema>

export const PaginatedTaskEventSerializerV2ListSchema = Schema.Array(TaskEventSerializerV2Schema)

export type PaginatedTaskEventSerializerV2ListSchema = Schema.Schema.Type<
  typeof PaginatedTaskEventSerializerV2ListSchema
>

export const TaskEventTrackSchema = Schema.Struct({
  assignee: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  event: EventEnumSchema.annotate({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  model: Schema.String.annotate({ readOnly: true }),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Event notes' })),
  task: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  task_event: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  to_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  track: LocationSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
}).annotate({
  description:
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
})

export type TaskEventTrackSchema = Schema.Schema.Type<typeof TaskEventTrackSchema>

export const PaginatedTaskEventTrackListSchema = Schema.Array(TaskEventTrackSchema)

export type PaginatedTaskEventTrackListSchema = Schema.Schema.Type<
  typeof PaginatedTaskEventTrackListSchema
>

export const TaskExportSchema = Schema.Struct({
  account__name: Schema.String,
  address__apartment_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__country_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__formatted_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__geocode_failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  address__geocoded_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  address__google_place_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__house_number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__location: LocationSchema,
  address__point_of_interest: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__postal_code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__raw_address: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  address__street: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  assignee__display_name: Schema.String.annotate({ readOnly: true }),
  assignee__email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  assignee__phone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  assignee_proximity: Schema.optionalKey(AssigneeProximityEnumSchema),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  cancelled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  contact__company: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__emails: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  contact__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  contact__phones: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  contact_address_external_id: Schema.NullOr(Schema.String).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by__display_name: Schema.String.annotate({ readOnly: true }),
  created_by__email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  created_by__phone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  description: Schema.optionalKey(Schema.String),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  is_full_load: Schema.optionalKey(Schema.Boolean),
  issues: Schema.Array(Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('')))),
  metadata__accepted_distance: Schema.Number.check(Schema.isInt()),
  metadata__accepted_duration: Schema.Struct({}),
  metadata__active_distance: Schema.Number.check(Schema.isInt()),
  metadata__active_duration: Schema.Struct({}),
  metadata__assigned_distance: Schema.Number.check(Schema.isInt()),
  metadata__assigned_duration: Schema.Struct({}),
  metadata__cancelled_distance: Schema.Number.check(Schema.isInt()),
  metadata__cancelled_duration: Schema.Struct({}),
  metadata__completed_distance: Schema.Number.check(Schema.isInt()),
  metadata__completed_duration: Schema.Struct({}),
  metadata__documents_count: Schema.Number.check(Schema.isInt()),
  metadata__events_count: Schema.Number.check(Schema.isInt()),
  metadata__failed_distance: Schema.Number.check(Schema.isInt()),
  metadata__failed_duration: Schema.Struct({}),
  metadata__forms_completed_count: Schema.Number.check(Schema.isInt()),
  metadata__forms_count: Schema.Number.check(Schema.isInt()),
  metadata__last_accepted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_active_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_assigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_cancelled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_task_event_notes: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ),
  metadata__last_transit_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__last_unassigned_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  metadata__signatures_count: Schema.Number.check(Schema.isInt()),
  metadata__task_event_notes_count: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  metadata__transit_distance: Schema.Number.check(Schema.isInt()),
  metadata__transit_duration: Schema.Struct({}),
  metadata__unassigned_distance: Schema.Number.check(Schema.isInt()),
  metadata__unassigned_duration: Schema.Struct({}),
  order__auto_assign: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  order__created_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__external_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__company: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__emails: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
  order__orderer__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__notes: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  order__orderer__phones: Schema.Array(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  ),
  order__reference: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  orderer__name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route__code: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  route__description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
})

export type TaskExportSchema = Schema.Schema.Type<typeof TaskExportSchema>

export const PaginatedTaskExportListSchema = Schema.Array(TaskExportSchema)

export type PaginatedTaskExportListSchema = Schema.Schema.Type<typeof PaginatedTaskExportListSchema>

export const TaskFormSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  edit_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ),
  pdf_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  view_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
})

export type TaskFormSchema = Schema.Schema.Type<typeof TaskFormSchema>

export const PaginatedTaskFormListSchema = Schema.Array(TaskFormSchema)

export type PaginatedTaskFormListSchema = Schema.Schema.Type<typeof PaginatedTaskFormListSchema>

export const TaskEventSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  event: EventEnumSchema.annotate({ readOnly: true }),
  field: Schema.Union([FieldEnumSchema, BlankEnumSchema]).annotate({ readOnly: true }),
  from_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'Event notes' })),
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  task_command: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  to_state: TaskEventTransitionStatesEnumSchema.annotate({ readOnly: true }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TaskEventSchema = Schema.Schema.Type<typeof TaskEventSchema>

export const TaskListSceneSchema = Schema.Struct({
  clients: Schema.Array(ClientSchema),
  orders: Schema.Array(OrderSchema),
  task_events_with_notes: Schema.Array(TaskEventSchema),
  task_metadatas: Schema.Array(TaskMetadataSchema),
  tasks: Schema.Array(LegacyTaskSchema),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  users: Schema.Array(PublicUserSchema),
})

export type TaskListSceneSchema = Schema.Schema.Type<typeof TaskListSceneSchema>

export const PaginatedTaskListSceneListSchema = Schema.Array(TaskListSceneSchema)

export type PaginatedTaskListSceneListSchema = Schema.Schema.Type<
  typeof PaginatedTaskListSceneListSchema
>

export const PaginatedTaskMetadataListSchema = Schema.Array(TaskMetadataSchema)

export type PaginatedTaskMetadataListSchema = Schema.Schema.Type<
  typeof PaginatedTaskMetadataListSchema
>

export const PaginatedTaskSerializerV2ListSchema = Schema.Array(TaskSerializerV2Schema)

export type PaginatedTaskSerializerV2ListSchema = Schema.Schema.Type<
  typeof PaginatedTaskSerializerV2ListSchema
>

export const TasksBackgroundImportSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assignees: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  celery_task_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ),
  ),
  completed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  errors: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  failed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  mapping: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  started_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  state: TasksBackgroundImportStateEnumSchema.annotate({ readOnly: true }),
  tasks_created: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({ readOnly: true }),
  tasks_data: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({
    writeOnly: true,
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TasksBackgroundImportSchema = Schema.Schema.Type<typeof TasksBackgroundImportSchema>

export const PaginatedTasksBackgroundImportListSchema = Schema.Array(TasksBackgroundImportSchema)

export type PaginatedTasksBackgroundImportListSchema = Schema.Schema.Type<
  typeof PaginatedTasksBackgroundImportListSchema
>

export const TimeLocationFeatureSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  heading: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: LocationSchema,
  model: Schema.String.annotate({ readOnly: true }),
  source: Schema.String.annotate({ readOnly: true }),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
}).annotate({
  description:
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
})

export type TimeLocationFeatureSchema = Schema.Schema.Type<typeof TimeLocationFeatureSchema>

export const PaginatedTimeLocationFeatureListSchema = Schema.Array(TimeLocationFeatureSchema)

export type PaginatedTimeLocationFeatureListSchema = Schema.Schema.Type<
  typeof PaginatedTimeLocationFeatureListSchema
>

export const TimeLocationSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  heading: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  location: LocationSchema,
  source: Schema.String.annotate({ readOnly: true }),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  user: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TimeLocationSchema = Schema.Schema.Type<typeof TimeLocationSchema>

export const PaginatedTimeLocationListSchema = Schema.Array(TimeLocationSchema)

export type PaginatedTimeLocationListSchema = Schema.Schema.Type<
  typeof PaginatedTimeLocationListSchema
>

export const TrackerSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  active_from: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  active_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  active_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  autozoom: Schema.optionalKey(Schema.Boolean),
  created_by: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  max_zoom_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  queued_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  reviewed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  reviews_allowed: Schema.optionalKey(Schema.Boolean),
  show_call_action: Schema.optionalKey(Schema.Boolean),
  show_destination: Schema.optionalKey(Schema.Boolean),
  show_driver_info: Schema.optionalKey(Schema.Boolean),
  show_eta: Schema.optionalKey(Schema.Boolean),
  show_logo: Schema.optionalKey(Schema.Boolean),
  show_path: Schema.optionalKey(Schema.Boolean),
  show_predicted_delivery: Schema.optionalKey(Schema.Boolean),
  show_sms_action: Schema.optionalKey(Schema.Boolean),
  tasks: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  tracking_page_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type TrackerSchema = Schema.Schema.Type<typeof TrackerSchema>

export const PaginatedTrackerListSchema = Schema.Array(TrackerSchema)

export type PaginatedTrackerListSchema = Schema.Schema.Type<typeof PaginatedTrackerListSchema>

export const UserSchema = Schema.Union([
  OnDutySchema,
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  ReadableUserSchema,
])

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const PaginatedUserListSchema = Schema.Array(UserSchema)

export type PaginatedUserListSchema = Schema.Schema.Type<typeof PaginatedUserListSchema>

export const WebhookStateEnumSchema = Schema.Literals(['inactive', 'active', 'disabled'])

export type WebhookStateEnumSchema = Schema.Schema.Type<typeof WebhookStateEnumSchema>

export const VersionEnumSchema = Schema.Literals([
  '2.4.13',
  '2.4.12',
  '2.4.11',
  '2.4.10',
  '2.4.9',
  '2.4.8',
  '2.4.7',
  '2.4.6',
  '2.4.5',
  '2.4.4',
  '2.4.3',
  '2.4.2',
  '2.4.1',
  '2.3.5',
  '2.3.4',
  '2.3.3',
  '2.3.2',
  '2.3.1',
  '2.3.0',
  '2.2.6',
  '2.2.5',
  '2.2.4',
  '2.2.3',
  '2.2.2',
  '2.2.1',
  '2.2.0',
  '2.1.1',
  '2.1.0',
  '2.0.0',
  '1.1.0',
  '1.0.0',
])

export type VersionEnumSchema = Schema.Schema.Type<typeof VersionEnumSchema>

export const WebhookSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  activated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  disable_message: Schema.String.annotate({ readOnly: true }),
  disabled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  document_events: Schema.optionalKey(Schema.Boolean),
  failure_count: Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  review_events: Schema.optionalKey(Schema.Boolean),
  shared_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  signature_events: Schema.optionalKey(Schema.Boolean),
  state: WebhookStateEnumSchema.annotate({ readOnly: true }),
  target: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  task_events: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  version: Schema.optionalKey(VersionEnumSchema),
})

export type WebhookSchema = Schema.Schema.Type<typeof WebhookSchema>

export const PaginatedWebhookListSchema = Schema.Array(WebhookSchema)

export type PaginatedWebhookListSchema = Schema.Schema.Type<typeof PaginatedWebhookListSchema>

export const PaginatedWorkerFeatureListSchema = Schema.Array(WorkerFeatureSchema)

export type PaginatedWorkerFeatureListSchema = Schema.Schema.Type<
  typeof PaginatedWorkerFeatureListSchema
>

export const StatusEnumSchema = Schema.Literals(['on_duty', 'off_duty'])

export type StatusEnumSchema = Schema.Schema.Type<typeof StatusEnumSchema>

export const WorkingStateSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  account_role: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ readOnly: true }),
  mode: Schema.optionalKey(ModeEnumSchema),
  status: StatusEnumSchema,
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type WorkingStateSchema = Schema.Schema.Type<typeof WorkingStateSchema>

export const PaginatedWorkingStateListSchema = Schema.Array(WorkingStateSchema)

export type PaginatedWorkingStateListSchema = Schema.Schema.Type<
  typeof PaginatedWorkingStateListSchema
>

export const PasswordChangeSchema = Schema.Struct({
  new_password1: Schema.String,
  new_password2: Schema.String,
  old_password: Schema.String,
})

export type PasswordChangeSchema = Schema.Schema.Type<typeof PasswordChangeSchema>

export const PasswordResetSchema = Schema.Struct({
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
})

export type PasswordResetSchema = Schema.Schema.Type<typeof PasswordResetSchema>

export const PasswordResetConfirmSchema = Schema.Struct({
  new_password1: Schema.String,
  new_password2: Schema.String,
  token: Schema.String,
  uidb64: Schema.String,
})

export type PasswordResetConfirmSchema = Schema.Schema.Type<typeof PasswordResetConfirmSchema>

export const PatchedAccountSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  assignee_proximity_radius: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  auto_assign_max_distance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How far can a task be auto assigned to a worker in meters?' }),
  ),
  auto_assign_max_tasks: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({ description: 'How many tasks can be auto assigned to a worker?' }),
  ),
  auto_assign_optimize: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Check the optimizer results before assignment?' }),
  ),
  auto_assign_orders: Schema.optionalKey(Schema.Boolean),
  auto_assign_rotate: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
    }),
  ),
  auto_assign_time_before: Schema.optionalKey(Schema.NullOr(Schema.String)),
  billing_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  billing_company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  billing_method: Schema.optionalKey(AccountBillingMethodEnumSchema.annotate({ readOnly: true })),
  billing_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  billing_phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  billing_vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  calendar_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  custom_integration_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  dashboard_task_template: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  dashboard_worker_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  date_format: Schema.optionalKey(DateFormatEnumSchema),
  distance_units: Schema.optionalKey(DistanceUnitsEnumSchema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  feature_address_autosuggest_provider: Schema.optionalKey(
    FeatureAddressAutosuggestProviderEnumSchema,
  ),
  feature_app_task_search: Schema.optionalKey(Schema.Boolean),
  feature_change_task_account: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  feature_document_signing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow choosing documents to sign.' }),
  ),
  feature_geocoding_country_code: Schema.optionalKey(
    CountryCodeEnumSchema.annotate({
      description: 'Limit geocoding to the selected country.',
      readOnly: true,
    }),
  ),
  feature_navigation_app_selection: Schema.optionalKey(Schema.Boolean),
  feature_navigation_use_address: Schema.optionalKey(Schema.Boolean),
  feature_show_tutorial: Schema.optionalKey(Schema.Boolean),
  feature_show_unassigned_to_workers: Schema.optionalKey(Schema.Boolean),
  feature_task_accept: Schema.optionalKey(Schema.Boolean),
  feature_task_created_sound: Schema.optionalKey(Schema.Boolean),
  feature_task_reject: Schema.optionalKey(Schema.Boolean),
  feature_tracker_reviews_allowed: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  language: Schema.optionalKey(LanguageEnumSchema),
  managers: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  optimization_objective: Schema.optionalKey(
    ObjectiveEnumSchema.annotate({
      description: 'Specify the default objective for your optimizationions',
    }),
  ),
  optimize_after_create: Schema.optionalKey(Schema.Boolean),
  owner: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  reference_autogenerate: Schema.optionalKey(Schema.Boolean),
  reference_length: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_offset: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference_prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  registry_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  review_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  slug: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(AccountStateEnumSchema.annotate({ readOnly: true })),
  stripe_customer_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  stripe_payment_method_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reflects current default payment method. For reference only. ',
      readOnly: true,
    }),
  ),
  task_duration: Schema.optionalKey(Schema.Struct({})),
  task_expiry_duration_from_complete_after: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_duration_from_complete_before: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'HH:mm:ss' }),
  ),
  task_expiry_state: Schema.optionalKey(TaskExpiryStateEnumSchema),
  time_format: Schema.optionalKey(TimeFormatEnumSchema),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vatin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  workers: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedAccountSchema = Schema.Schema.Type<typeof PatchedAccountSchema>

export const PatchedAccountRoleSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  activated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  display_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  is_integration: Schema.optionalKey(Schema.Boolean),
  is_manager: Schema.optionalKey(Schema.Boolean),
  is_on_duty: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  is_worker: Schema.optionalKey(Schema.Boolean),
  last_time_location: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  route_end_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  route_start_address: Schema.optionalKey(Schema.NullOr(NestedAddressSchema)),
  show_unassigned: Schema.optionalKey(Schema.Boolean),
  signature_image: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(AccountRoleStateEnumSchema.annotate({ readOnly: true })),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  vehicle_capacity: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  vehicle_profile: Schema.optionalKey(VehicleProfileEnumSchema),
  vehicle_registration_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ),
  vehicle_service_time_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
  vehicle_speed_factor: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
  ),
})

export type PatchedAccountRoleSchema = Schema.Schema.Type<typeof PatchedAccountRoleSchema>

export const PatchedAuthenticatedUserUpdateSchema = Schema.Struct({
  address: Schema.optionalKey(NestedAddressSchema),
  display_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedAuthenticatedUserUpdateSchema = Schema.Schema.Type<
  typeof PatchedAuthenticatedUserUpdateSchema
>

export const PatchedBraintreeCustomerSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  braintree_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    ),
  ),
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  payment_method_nonce: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 14, {
        expected: 'a string of at most 14 characters',
      }),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vat: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
})

export type PatchedBraintreeCustomerSchema = Schema.Schema.Type<
  typeof PatchedBraintreeCustomerSchema
>

export const PatchedClientSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  archived: Schema.optionalKey(Schema.Boolean),
  contact_addresses: Schema.optionalKey(
    Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  slug: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({ readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedClientSchema = Schema.Schema.Type<typeof PatchedClientSchema>

export const PatchedClientRoleSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Designates whether this Client Role should be treated as active.',
    }),
  ),
  is_manager: Schema.optionalKey(Schema.Boolean),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type PatchedClientRoleSchema = Schema.Schema.Type<typeof PatchedClientRoleSchema>

export const PatchedContactAddressSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  address: Schema.optionalKey(NestedAddressSchema),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  contact: Schema.optionalKey(NestedContactSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_orderer: Schema.optionalKey(Schema.Boolean),
  is_receiver: Schema.optionalKey(Schema.Boolean),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedContactAddressSchema = Schema.Schema.Type<typeof PatchedContactAddressSchema>

export const PatchedEmailSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  from_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  message: Schema.optionalKey(Schema.String),
  notification: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  received_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  reply_to_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  sender: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(EmailStateEnumSchema.annotate({ readOnly: true })),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  to_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedEmailSchema = Schema.Schema.Type<typeof PatchedEmailSchema>

export const PatchedExportSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  export_model: Schema.optionalKey(ExportModelEnumSchema),
  field_names: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  format: Schema.optionalKey(FormatEnumSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedExportSchema = Schema.Schema.Type<typeof PatchedExportSchema>

export const PatchedFormRuleSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  edit_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  pdf_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  rules: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  view_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
})

export type PatchedFormRuleSchema = Schema.Schema.Type<typeof PatchedFormRuleSchema>

export const PatchedInvoiceSchema = Schema.Struct({
  account: Schema.optionalKey(InvoiceAccountSchema.annotate({ readOnly: true })),
  billing_method: Schema.optionalKey(InvoiceBillingMethodEnumSchema.annotate({ readOnly: true })),
  confirmed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  confirmed_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  currency: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  due_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  items: Schema.optionalKey(Schema.Array(InvoiceItemSchema).annotate({ readOnly: true })),
  paid_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  period: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description: 'Indicates what period the price was calculated for',
      readOnly: true,
    }),
  ),
  pricing: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  state: Schema.optionalKey(InvoiceStateEnumSchema.annotate({ readOnly: true })),
  total_no_vat: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({ readOnly: true }),
  ),
  total_vat: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({ readOnly: true }),
  ),
  total_with_vat: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?\d{0,7}(?:\.\d{0,2})?$/)).annotate({ readOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  vat: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
})

export type PatchedInvoiceSchema = Schema.Schema.Type<typeof PatchedInvoiceSchema>

export const PatchedMetafieldSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  choices: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    ),
  ),
  choices_url: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  field_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_editable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Editable by manager' })),
  is_editable_assignee: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Editable by assignee' }),
  ),
  is_persistent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Metadata, that will be copied to on recurrence.' }),
  ),
  is_required: Schema.optionalKey(Schema.Boolean),
  is_searchable: Schema.optionalKey(Schema.Boolean),
  key: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/[a-z0-9]+$/),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  namespace: Schema.String.check(
    Schema.isPattern(/[a-z0-9]+$/),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('gsmtasks'))),
  ordering: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  show_in_detail_view: Schema.optionalKey(Schema.Boolean),
  show_in_list_view: Schema.optionalKey(Schema.Boolean),
  show_in_mobile_app: Schema.optionalKey(Schema.Boolean),
  show_in_pod: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_assignment: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_drop_off: Schema.optionalKey(Schema.Boolean),
  show_when_task_type_pick_up: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  value_type: Schema.optionalKey(ValueTypeEnumSchema),
})

export type PatchedMetafieldSchema = Schema.Schema.Type<typeof PatchedMetafieldSchema>

export const PatchedNotificationTemplateSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  email_reply_to: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  event: Schema.optionalKey(Schema.Union([EventEnumSchema, BlankEnumSchema])),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.optionalKey(Schema.Boolean),
  message: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  recipient: Schema.optionalKey(
    Schema.NullOr(Schema.Union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  scheduled_time_change: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(Schema.Union([TaskStateEnumSchema, BlankEnumSchema])),
  task_category: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  via_app: Schema.optionalKey(Schema.Boolean),
  via_email: Schema.optionalKey(Schema.Boolean),
  via_sms: Schema.optionalKey(Schema.Boolean),
})

export type PatchedNotificationTemplateSchema = Schema.Schema.Type<
  typeof PatchedNotificationTemplateSchema
>

export const PatchedOrderSerializerV2Schema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  client: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      readOnly: true,
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  orderer: Schema.optionalKey(NestedContactSchema),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  tasks: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  tasks_data: Schema.optionalKey(
    Schema.Array(TaskSerializerV2Schema).annotate({ writeOnly: true }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedOrderSerializerV2Schema = Schema.Schema.Type<
  typeof PatchedOrderSerializerV2Schema
>

export const PatchedPushNotificationSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  event: Schema.optionalKey(
    Schema.NullOr(Schema.Union([EventEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  external_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  message: Schema.optionalKey(Schema.String),
  notification: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  pending_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  recipient: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(PushNotificationStateEnumSchema.annotate({ readOnly: true })),
  subject: Schema.optionalKey(Schema.String),
  task: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedPushNotificationSchema = Schema.Schema.Type<typeof PatchedPushNotificationSchema>

export const PatchedRecurrenceSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  last_recurred_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  last_scheduled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  next_scheduled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  order: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  rrule: Schema.optionalKey(Schema.String),
  tasks_data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  timezone: Schema.optionalKey(TimezoneEnumSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedRecurrenceSchema = Schema.Schema.Type<typeof PatchedRecurrenceSchema>

export const PatchedRouteSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  assignee: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  end_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  end_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  start_location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  start_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedRouteSchema = Schema.Schema.Type<typeof PatchedRouteSchema>

export const PatchedSMSSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  alphanumeric_sender_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  external_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ),
  ),
  failed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  message: Schema.optionalKey(Schema.NullOr(Schema.String)),
  notification: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  received_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  segments_count: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  sender: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  state: Schema.optionalKey(EmailStateEnumSchema.annotate({ readOnly: true })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedSMSSchema = Schema.Schema.Type<typeof PatchedSMSSchema>

export const PatchedTaskFormSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  edit_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  link: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  pdf_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  task: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  view_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
})

export type PatchedTaskFormSchema = Schema.Schema.Type<typeof PatchedTaskFormSchema>

export const PatchedTaskSerializerV2Schema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  actions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  ),
  address: Schema.optionalKey(NestedAddressSchema),
  assignee: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  assignee_proximity: Schema.optionalKey(AssigneeProximityEnumSchema.annotate({ readOnly: true })),
  auto_assign: Schema.optionalKey(Schema.Boolean),
  barcodes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
  ),
  cancelled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  category: Schema.optionalKey(TaskCategoryEnumSchema),
  complete_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  complete_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  contact: Schema.optionalKey(NestedContactSchema),
  contact_address: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  contact_address_external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
  ),
  counts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  documents: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  external_id: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ),
  ),
  forms: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  issues: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
  ),
  metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  orderer: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      writeOnly: true,
    }),
  ),
  orderer_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  position: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(253402300799),
      ),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-2147483648),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  route: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  scheduled_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-2147483648),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  ),
  state: Schema.optionalKey(TaskStateEnumSchema.annotate({ readOnly: true })),
  trackers: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      readOnly: true,
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedTaskSerializerV2Schema = Schema.Schema.Type<typeof PatchedTaskSerializerV2Schema>

export const PatchedTimeLocationFeatureSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  altitude: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  battery_level: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  heading: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  location: Schema.optionalKey(LocationSchema),
  model: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  source: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  speed: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  state: Schema.optionalKey(TimeLocationStateEnumSchema),
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  user: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
})

export type PatchedTimeLocationFeatureSchema = Schema.Schema.Type<
  typeof PatchedTimeLocationFeatureSchema
>

export const PatchedTrackerSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  active_from: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  active_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  active_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  autozoom: Schema.optionalKey(Schema.Boolean),
  created_by: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  max_zoom_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-2147483648),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  queued_states: Schema.optionalKey(Schema.Array(TaskStateEnumSchema)),
  reviewed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  reviews_allowed: Schema.optionalKey(Schema.Boolean),
  show_call_action: Schema.optionalKey(Schema.Boolean),
  show_destination: Schema.optionalKey(Schema.Boolean),
  show_driver_info: Schema.optionalKey(Schema.Boolean),
  show_eta: Schema.optionalKey(Schema.Boolean),
  show_logo: Schema.optionalKey(Schema.Boolean),
  show_path: Schema.optionalKey(Schema.Boolean),
  show_predicted_delivery: Schema.optionalKey(Schema.Boolean),
  show_sms_action: Schema.optionalKey(Schema.Boolean),
  tasks: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  tracking_page_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
})

export type PatchedTrackerSchema = Schema.Schema.Type<typeof PatchedTrackerSchema>

export const PatchedWebhookSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  activated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  disable_message: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  disabled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  document_events: Schema.optionalKey(Schema.Boolean),
  failure_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
  ),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  notification_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        Schema.makeFilter((input) => [...input].length <= 254, {
          expected: 'a string of at most 254 characters',
        }),
      ),
    ),
  ),
  review_events: Schema.optionalKey(Schema.Boolean),
  shared_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ),
  ),
  signature_events: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(WebhookStateEnumSchema.annotate({ readOnly: true })),
  target: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
  task_events: Schema.optionalKey(Schema.Boolean),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      readOnly: true,
    }),
  ),
  version: Schema.optionalKey(VersionEnumSchema),
})

export type PatchedWebhookSchema = Schema.Schema.Type<typeof PatchedWebhookSchema>

export const RegistrationAccountSchema = Schema.Struct({
  country_code: Schema.optionalKey(Schema.Union([CountryCodeEnumSchema, BlankEnumSchema])),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  language: Schema.optionalKey(LanguageEnumSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.Union([TimezoneEnumSchema, BlankEnumSchema, NullEnumSchema])),
  ),
  type: Schema.optionalKey(Schema.Union([Type21dEnumSchema, BlankEnumSchema])),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ),
  ),
})

export type RegistrationAccountSchema = Schema.Schema.Type<typeof RegistrationAccountSchema>

export const RegistrationUserSchema = Schema.Struct({
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
  name: Schema.String,
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ writeOnly: true }),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    readOnly: true,
  }),
})

export type RegistrationUserSchema = Schema.Schema.Type<typeof RegistrationUserSchema>

export const RegistrationSchema = Schema.Struct({
  account: RegistrationAccountSchema,
  token: Schema.String.annotate({ readOnly: true }),
  user: RegistrationUserSchema,
})

export type RegistrationSchema = Schema.Schema.Type<typeof RegistrationSchema>

export const RenderRequestSchema = Schema.Struct({
  task: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type RenderRequestSchema = Schema.Schema.Type<typeof RenderRequestSchema>

export const SignatureDeleteActionSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  signatures: Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type SignatureDeleteActionSchema = Schema.Schema.Type<typeof SignatureDeleteActionSchema>

export const TaskAccountChangeSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
})

export type TaskAccountChangeSchema = Schema.Schema.Type<typeof TaskAccountChangeSchema>

export const TaskActionSchema = Schema.Struct({
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String),
})

export type TaskActionSchema = Schema.Schema.Type<typeof TaskActionSchema>

export const TaskAssignSchema = Schema.Struct({
  assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
  notes: Schema.optionalKey(Schema.String),
})

export type TaskAssignSchema = Schema.Schema.Type<typeof TaskAssignSchema>

export const TaskListReorderRequestSchema = Schema.Struct({
  account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  assign_tasks: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  assignee: Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  reorder_tasks: Schema.Array(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})

export type TaskListReorderRequestSchema = Schema.Schema.Type<typeof TaskListReorderRequestSchema>

export const TasksStatesCountSchema = Schema.Struct({
  accepted: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  active: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  assigned: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  cancelled: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  completed: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  failed: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  transit: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
  unassigned: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ readOnly: true }),
})

export type TasksStatesCountSchema = Schema.Schema.Type<typeof TasksStatesCountSchema>

export const TasksStatesCountResponseSchema = Schema.Struct({
  dates: Schema.Record(Schema.String, TasksStatesCountSchema).annotate({ readOnly: true }),
})

export type TasksStatesCountResponseSchema = Schema.Schema.Type<
  typeof TasksStatesCountResponseSchema
>

export const UserActivationSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  token: Schema.String.check(Schema.isUUID()).annotate({ writeOnly: true }),
})

export type UserActivationSchema = Schema.Schema.Type<typeof UserActivationSchema>

export const WorkerTrackSchema = Schema.Struct({
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String.annotate({ readOnly: true }),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  track: LocationSchema,
  user: Schema.String.check(Schema.isUUID()),
}).annotate({
  description:
    'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
})

export type WorkerTrackSchema = Schema.Schema.Type<typeof WorkerTrackSchema>
