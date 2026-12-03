import { type } from 'arktype'

export const AddressSchema = type({
  'category?': type('string').describe('Category of the contact element'),
  'cityName?': type('string')
    .and(/[a-zA-Z -]{1,35}/)
    .describe('Full city name. Example: Dublin'),
  'countryCode?': type('string')
    .and(/[a-zA-Z]{2}/)
    .describe('ISO 3166-1 country code'),
  'lines?': type('string[]').describe(
    'Line 1 = Street address, Line 2 = Apartment, suite, unit, building, floor, etc',
  ),
  'postalBox?': type('string').describe('E.g. BP 220'),
  'postalCode?': type('string').describe('Example: 74130'),
  'state?': type('string').describe('State, province or country name'),
  'stateCode?': type('string')
    .and(/[a-zA-Z0-9]{1,2}/)
    .describe('State code (two character standard IATA state code)'),
  'text?': type('string').describe(
    'Field containing a full unformatted address. Only applicable when the fields lines, postalCode, countryCode, cityName are not filled.',
  ),
}).describe('Address information')

export type AddressSchema = typeof AddressSchema.infer

export const AircraftSchema = type({
  'aircraftDescription?': type('string').describe(
    'aircraft description (ex BOEING 737 ALL SERIES PASSENGER)',
  ),
  'aircraftType?': type('string').describe('aircraft type (ex 320, 777, ...)'),
}).describe('description of the aircraft equipment')

export type AircraftSchema = typeof AircraftSchema.infer

export const ArrivalAirSchema = type({
  'iataCode?': type('string').describe('IATA Airport code'),
  'localDateTime?': type('string').describe(
    'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
  ),
  'terminal?': type('string').describe('Terminal name / number'),
}).describe('Departure or arrival information')

export type ArrivalAirSchema = typeof ArrivalAirSchema.infer

export const ArrivalAirportLocationSchema = type({
  'address?': AddressSchema,
  'name?': type('string').describe(
    'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
  ),
}).describe('Description of a particular point or place in physical space')

export type ArrivalAirportLocationSchema = typeof ArrivalAirportLocationSchema.infer

export const WeightSchema = type({
  'amount?': type('string').describe(
    'Defines the weight value with the specified unit with decimal position.',
  ),
}).describe('An object representing weight and unit.')

export type WeightSchema = typeof WeightSchema.infer

export const BaggagesSchema = type({
  'quantity?': type('number.integer').describe('Total number of units'),
  'weight?': WeightSchema,
})

export type BaggagesSchema = typeof BaggagesSchema.infer

export const DepartureAirSchema = type({
  'checkInEndTime?': 'string',
  'iataCode?': type('string').describe('IATA Airport code'),
  'localDateTime?': type('string').describe(
    'Local schedule dateTime of the departure or arrival. Conversion of dateTime in local date time.',
  ),
  'terminal?': type('string').describe('Terminal name / number'),
}).describe('Departure or arrival information')

export type DepartureAirSchema = typeof DepartureAirSchema.infer

export const DepartureAirportLocationSchema = type({
  'address?': AddressSchema,
  'name?': type('string').describe(
    'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
  ),
}).describe('Description of a particular point or place in physical space')

export type DepartureAirportLocationSchema = typeof DepartureAirportLocationSchema.infer

export const CarrierSchema = type({
  'name?': type('string').describe('Common name of the organization.'),
}).describe('Includes the common name of the carrier (Operating or Marketing)')

export type CarrierSchema = typeof CarrierSchema.infer

export const FlightDesignatorSchema = type({
  'carrierCode?': type('string').describe('Two letter IATA standard carrier code'),
  'flightNumber?': type('string').describe('1-4 digit number'),
  'operationalSuffix?': type('string').describe('the operational suffix'),
})

export type FlightDesignatorSchema = typeof FlightDesignatorSchema.infer

export const MarketingSchema = type({
  'carrier?': CarrierSchema,
  'flightDesignator?': FlightDesignatorSchema,
})

export type MarketingSchema = typeof MarketingSchema.infer

export const MealSchema = type({
  'code?': type('string').describe('Code of the meal served on board'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 199 || ctx.mustBe('at most 199 characters'))
    .describe('Description of the meal served on board'),
})

export type MealSchema = typeof MealSchema.infer

export const OperatingSchema = type({
  'carrier?': CarrierSchema,
  'flightDesignator?': FlightDesignatorSchema,
})

export type OperatingSchema = typeof OperatingSchema.infer

export const SeatsSchema = type({
  'cabin?': type('string').describe('Cabin code associated to the seat'),
  'number?': type('string').describe(
    "Seat number corresponding to the concatenation of the seatmap row and the column information, for example 12B'",
  ),
}).describe('')

export type SeatsSchema = typeof SeatsSchema.infer

export const AssociationRefsSchema = type({
  'id?': type('string').describe('Id of related resource'),
  'type?': type('string').describe('Type of related resource'),
}).describe('')

export type AssociationRefsSchema = typeof AssociationRefsSchema.infer

export const AirDataSchema = type({
  'aircraft?': AircraftSchema,
  'arrival?': ArrivalAirSchema,
  'arrivalAirportLocation?': ArrivalAirportLocationSchema,
  'baggages?': BaggagesSchema,
  'confirmationNumber?': 'string',
  'departure?': DepartureAirSchema,
  'departureAirportLocation?': DepartureAirportLocationSchema,
  'marketing?': MarketingSchema,
  'meal?': MealSchema,
  'operating?': OperatingSchema,
  'seats?': type(
    type(SeatsSchema).and(type({ 'associationRefs?': type(AssociationRefsSchema).array() })),
  ).array(),
}).describe('')

export type AirDataSchema = typeof AirDataSchema.infer

export const AirSchema = type({ 'air?': AirDataSchema })

export type AirSchema = typeof AirSchema.infer

export const ArrivalSchema = type({
  'iataCode?': type('string').describe('IATA location code'),
  'name?': type('string').describe(
    'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
  ),
  'subtype?': type('string').describe(
    'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
  ),
}).describe('\t\nDescription of a particular point or place in physical space')

export type ArrivalSchema = typeof ArrivalSchema.infer

export const AssociatedEquipmentsSchema = type({
  'name?': type('string')
    .and(/[a-zA-Z]{1-70}/)
    .describe('Equipment name'),
}).describe(
  'Used to convey information about special equipments (GPS, Baby seat, ...) associated to the car booking.',
)

export type AssociatedEquipmentsSchema = typeof AssociatedEquipmentsSchema.infer

export const DescriptionSchema = type({ 'text?': type('string').describe('Free Text') }).describe(
  '\t\nSpecific type to convey a list of string for specific information type ( via qualifier) in specific character set, or language',
)

export type DescriptionSchema = typeof DescriptionSchema.infer

export const CancellationSchema = type({ 'description?': DescriptionSchema })

export type CancellationSchema = typeof CancellationSchema.infer

export const PhoneSchema = type({
  'category?': type("'BUSINESS' | 'PERSONAL' | 'OTHER'").describe(
    'Category of the contact element',
  ),
  'countryCode?': type('string')
    .and(/[A-Z]{2}/)
    .describe('Country code of the country (ISO3166-1). E.g. "US" for the United States'),
  'number?': type('string')
    .and(/{0-9]{1,15}/)
    .describe(
      'Phone number. Composed of digits only. The number of digits depends on the country.',
    ),
}).describe('Phone information.')

export type PhoneSchema = typeof PhoneSchema.infer

export const ContactSchema = type({ 'phone?': PhoneSchema })

export type ContactSchema = typeof ContactSchema.infer

export const DriverSchema = type({ 'contacts?': type(ContactSchema).array() })

export type DriverSchema = typeof DriverSchema.infer

export const LocationSchema = type({
  'address?': AddressSchema,
  'iataCode?': type('string').describe('IATA location code'),
}).describe('Description of a particular point or place in physical space')

export type LocationSchema = typeof LocationSchema.infer

export const DropoffSchema = type({
  'localDateTime?': type('string').describe('local date and time compliant with ISO8601.'),
  'location?': LocationSchema,
}).describe('dropoff location and time of the rented vehicle.')

export type DropoffSchema = typeof DropoffSchema.infer

export const PickupSchema = type({
  'localDateTime?': type('string').describe('local date and time compliant with ISO8601.'),
  'location?': LocationSchema,
}).describe('\t\nPick-up location and time of the rented vehicle.')

export type PickupSchema = typeof PickupSchema.infer

export const CarVehicleSchema = type({
  'acrissCode?': type('string').describe('Association of car rental industry systems standards'),
  'carModel?': type('string').describe('Car model name'),
  'doors?': type('number.integer').describe('Number of doors'),
})

export type CarVehicleSchema = typeof CarVehicleSchema.infer

export const CarDataSchema = type({
  'associatedEquipments?': type(AssociatedEquipmentsSchema).array(),
  'confirmationNumber?': type('string')
    .and(/[a-zA-Z0-9]{1-20}/)
    .describe('Confirmation number'),
  'driver?': DriverSchema,
  'dropoff?': DropoffSchema,
  'pickup?': PickupSchema,
  'serviceProviderName?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('car provider information(Car rental compay name)'),
  'vehicle?': CarVehicleSchema,
}).describe('Car Product')

export type CarDataSchema = typeof CarDataSchema.infer

export const CarSchema = type({ 'car?': CarDataSchema })

export type CarSchema = typeof CarSchema.infer

export const ContactHotelSchema = type({ 'phone?': type('string').describe('phome number') })

export type ContactHotelSchema = typeof ContactHotelSchema.infer

export const DepartureSchema = type({
  'iataCode?': type('string').describe('IATA location code'),
  'name?': type('string').describe(
    'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
  ),
  'subType?': type('string').describe(
    'Location sub-type (e.g. airport, port, rail-station, restaurant, atm...)',
  ),
}).describe('Description of a particular point or place in physical space')

export type DepartureSchema = typeof DepartureSchema.infer

export const EmailSchema = type({
  'address?': type('string').describe('Email address (e.g. john@smith.com)'),
  'category?': type("'BUSINESS' | 'PERSONAL' | 'OTHER'").describe(
    'Category of the contact element',
  ),
}).describe('Email information.')

export type EmailSchema = typeof EmailSchema.infer

export const EndSchema = type({
  'address?': AddressSchema,
  'iataCode?': type('string').describe('IATA location code'),
  'localDateTime?': type('string').describe(
    'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
  ),
  'name?': type('string').describe(
    'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
  ),
}).describe('Description of a particular point or place in physical space')

export type EndSchema = typeof EndSchema.infer

export const IssueSchema = type({
  'code?': type('number.integer').describe(
    'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
  ),
  'detail?': type('string').describe(
    'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
  ),
  'source?': type({
    'example?': type('string').describe(
      'A sample input to guide the user when resolving this issue',
    ),
    'parameter?': type('string').describe(
      'The key of the URI path or query parameter that caused the error',
    ),
    'pointer?': type('string').describe(
      'A JSON Pointer RFC6901 to the associated entity in the request body that caused this error',
    ),
  }),
  'status?': type('number.integer').describe(
    'The HTTP status code of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
  ),
  'title?': type('string').describe(
    'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
  ),
}).describe('The Error Definition')

export type IssueSchema = typeof IssueSchema.infer

export const Error400Schema = type({ 'errors?': type(IssueSchema).array() })

export type Error400Schema = typeof Error400Schema.infer

export const Error500Schema = type({ 'errors?': type(IssueSchema).array() })

export type Error500Schema = typeof Error500Schema.infer

export const Error501Schema = type({ 'errors?': type(IssueSchema).array() })

export type Error501Schema = typeof Error501Schema.infer

export const GuestsSchema = type({
  'adults?': type('number.integer >= 1 & number.integer % 9').describe(
    'number of adult guests (1-9) per room',
  ),
  'childAge?': type('number.integer[]').describe(
    'Comma separated list of ages of each child at the time of check-out from the hotel. If several children have the same age, the ages will be repeated.',
  ),
})

export type GuestsSchema = typeof GuestsSchema.infer

export const PoliciesSchema = type({ 'cancellation?': CancellationSchema }).describe(
  'Booking Rules',
)

export type PoliciesSchema = typeof PoliciesSchema.infer

export const TypeEstimatedSchema = type({
  'bedType?': type('string').describe('Type of the bed'),
  'beds?': type('number.integer').describe('Number of beds in the room (1-9)'),
  'category?': type('string').describe('Category code'),
}).describe(
  '\t\nestimated room category, bed type and number of beds in the room. This information has been parsed from the room description, and is thus only provided for informational purposes',
)

export type TypeEstimatedSchema = typeof TypeEstimatedSchema.infer

export const RoomSchema = type({
  'type?': type('string')
    .and(/^[A-Z0-9*]{3}$/)
    .describe(
      'Room type code, 3 character identifier of the room. The first character identifies the room type category. The second numeric character identifies the number of beds. The third character identifies the bed type. There is a special case where ROH is returned, this value stands for Run Of House.',
    ),
  'typeEstimated?': TypeEstimatedSchema,
})

export type RoomSchema = typeof RoomSchema.infer

export const HotelDataSchema = type({
  'address?': AddressSchema,
  'amenities?': type('string[]').describe('amenities (list)'),
  'checkInDate?': type('string').describe(
    'heck-in date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is today date (no dates in the past).',
  ),
  'checkOutDate?': type('string').describe(
    'check-out date of the stay (hotel local date). Format YYYY-MM-DD The lowest accepted value is checkInDate+1.',
  ),
  'confirmationNumber?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Confirmation number'),
  'contact?': ContactHotelSchema,
  'description?': DescriptionSchema,
  'guests?': GuestsSchema,
  'name?': type('string').describe('Hotel Name'),
  'policies?': PoliciesSchema,
  'room?': RoomSchema,
  'roomQuantity?': type('number.integer >= 1 & number.integer % 9').describe(
    'number of rooms (1-9)',
  ),
}).describe('\t\nHotel product')

export type HotelDataSchema = typeof HotelDataSchema.infer

export const HotelSchema = type({ 'hotel?': HotelDataSchema })

export type HotelSchema = typeof HotelSchema.infer

export const NameSchema = type({
  'firstName?': type('string').describe('First name.'),
  'lastName?': type('string').describe('Last name.'),
  'middleName?': type('string').describe('Middle name(s), for example "Lee" in "John Lee Smith".'),
  'prefix?': type('string').describe('Name prefix (e.g. Doctor)'),
  'suffix?': type('string').describe('Name suffix (e.g. Junior, III, etc).'),
  'title?': type('string').describe(
    'Contains all the suffixes and prefixes that can be appended to a name - Mr, Miss, Pr. - E.g. " Mr".',
  ),
}).describe('Description of the name of a physical person')

export type NameSchema = typeof NameSchema.infer

export const PriceSchema = type({
  'base?': 'string',
  'currency?': type('string').describe('currency Code apply to all elements of the price'),
  'total?': type('string').describe('Total = base + totalTaxes +'),
  'totalTaxes?': 'string',
}).describe('Price valuation information')

export type PriceSchema = typeof PriceSchema.infer

export const StakeholderSchema = type({
  'age?': type('number.integer').describe('Current age of the individual.'),
  'dateOfBirth?': type('string').describe("The individual's date of birth."),
  'id?': type('string').describe('item identifier'),
  'name?': NameSchema,
  'nationality?': type('string').describe('Nationality of the Stakeholder'),
  'passangerTypeCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      '3-characters code defining the passenger type - possible values: ADT, CHD, INS, INF, UNA',
    ),
}).describe(
  'Definition of PNR travelers. Fields gender, nationality, placeOfBirth, countryOfResidence are only populated for passengerDelivery resources.',
)

export type StakeholderSchema = typeof StakeholderSchema.infer

export const StartSchema = type({
  'address?': AddressSchema,
  'iataCode?': type('string').describe('IATA location code'),
  'localDateTime?': type('string').describe(
    'Local Date/Time of the itinerary end in format ISO 8601 (YYYY-MM-DDTHH:MM:SS)',
  ),
  'name?': type('string').describe(
    'Label associated to the location (e.g. Eiffel Tower, Madison Square)',
  ),
}).describe('Description of a particular point or place in physical space')

export type StartSchema = typeof StartSchema.infer

export const VehicleSchema = type({
  'code?': 'string',
  'displayName?': 'string',
  'number?': 'string',
  'vehicleType?': type('string').describe(
    'Code (codelist TVT) for the generic transport service returned, e.g. High speed, Intercities, Night and so on',
  ),
}).describe(
  'Vehicle describes the transportation means e.g. a Train, a Bus, etc. It may be further characterized, in the case of a Train, it contains the Train Number, Code etc.',
)

export type VehicleSchema = typeof VehicleSchema.infer

export const TrainDataSchema = type({
  'arrival?': ArrivalSchema,
  'arrivalDateTime?': type('string').describe(
    'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
  ),
  'arrivalTrack?': 'string',
  'bookingClass?': type('string')
    .and(/[a-zA-Z0-9]{1-2}/)
    .describe('Booking class'),
  'confirmNbr?': type('string')
    .and(/[a-zA-Z0-9]{1-20}/)
    .describe('Confirmation number'),
  'departure?': DepartureSchema,
  'departureDateTime?': type('string').describe(
    'Date in ISO 8601 (http://www.w3.org/TR/NOTE-datetime), YYYY-MM-DDTHH:MM:SSZ.',
  ),
  'departureTrack?': 'string',
  'duration?': type('string').describe(
    'Duration in ISO 8601 / RFC 3339 (https://www.ietf.org/rfc/rfc3339.txt), P[n]Y[n]M[n]DT[n]H[n]M[n]S.',
  ),
  'seats?': type(SeatsSchema).array(),
  'serviceProviderName?': type('string').describe('Provider name'),
  'vehicle?': VehicleSchema,
}).describe('Train Product')

export type TrainDataSchema = typeof TrainDataSchema.infer

export const TrainSchema = type({ 'train?': TrainDataSchema })

export type TrainSchema = typeof TrainSchema.infer

export const TravelAgencySchema = type({
  'address?': AddressSchema,
  'email?': EmailSchema,
  'officeName?': type('string').describe('Office name of the travel agency'),
  'phone?': PhoneSchema,
}).describe('details on the travel agency owning the trip')

export type TravelAgencySchema = typeof TravelAgencySchema.infer

export const TripSchema = type({
  'bookingDate?': type('string').describe('itinerary booking date'),
  'bookingNumber?': type('string').describe('Ticket No(Specially for Air and Train segment)'),
  'creationDateTime?': type('string').describe(
    'Date of the trip point optional time and time offset in ISO 8601 format, e.g. 2017-02-10T20:40:00+02:00',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Trip description'),
  'end?': EndSchema,
  'price?': PriceSchema,
  'products?': type(
    type(type(type(AirSchema).or(HotelSchema)).or(CarSchema)).or(TrainSchema),
  ).array(),
  'provider?': type('string')
    .and(/[a-zA-Z0-9]{1-35}/)
    .describe('information of the booking provider'),
  'reference?': type('string')
    .and(/[a-f0-9]{6,10}/)
    .describe('Reference of the Trip'),
  'stakeholders?': type(StakeholderSchema).array(),
  'start?': StartSchema,
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Trip label or name'),
  'travelAgency?': TravelAgencySchema,
  'type?': type('string').describe('the resource name'),
})

export type TripSchema = typeof TripSchema.infer

export const WarningsSchema = type({
  'code?': type('number.integer').describe(
    'A machine-readable warning code from the Canned Messages table, that will enable the API Consumers code to handle this type of warning',
  ),
  'detail?': type('string').describe(
    'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
  ),
  'source?': type({
    'example?': type('string').describe(
      'A sample input to guide the user when resolving this issue',
    ),
    'parameter?': type('string').describe(
      'The key of the URI path or query parameter that caused the warning',
    ),
    'pointer?': type('string').describe(
      'A JSON Pointer RFC6901 to the associated entity in the request body that caused this warning',
    ),
  }).describe('The Warning Source Definition'),
  'title?': type('string').describe(
    'An warning title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
  ),
}).describe('The Warning Definition')

export type WarningsSchema = typeof WarningsSchema.infer
