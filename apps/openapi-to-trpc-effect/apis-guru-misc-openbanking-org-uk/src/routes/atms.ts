import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const atmsRouter = t.router({
  getAtms: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            data: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  ATMID: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 35, {
                      expected: 'a string of at most 35 characters',
                    }),
                  ).annotate({
                    description:
                      'ATM terminal device identification for the acquirer and the issuer',
                  }),
                  ATMServices: Schema.Array(
                    Schema.Literals([
                      'Balance',
                      'BillPayments',
                      'CashDeposits',
                      'CashWithdrawal',
                      'CharityDonation',
                      'ChequeBookRequest',
                      'ChequeDeposits',
                      'FastCash',
                      'MiniStatement',
                      'MobileBankingRegistration',
                      'MobilePaymentRegistration',
                      'MobilePhoneTopUp',
                      'OrderStatement',
                      'PINActivation',
                      'PINChange',
                    ]).annotate({ description: 'Information about ATM services' }),
                  )
                    .check(Schema.isMinLength(1), Schema.isUnique())
                    .annotate({ description: 'Information about ATM services' }),
                  AccessibilityTypes: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals([
                        'AudioCashMachine',
                        'AutomaticDoors',
                        'ChairAccess',
                        'DriveThru',
                        'ExternalRamp',
                        'InductionLoop',
                        'InternalRamp',
                        'LevelAccess',
                        'LowerLevelCounter',
                        'WheelchairAccess',
                      ]).annotate({ description: 'Information about the accessibility' }),
                    )
                      .check(Schema.isUnique())
                      .annotate({ description: 'Information about the accessibility' }),
                  ),
                  AdditionalATMServices: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 350, {
                          expected: 'a string of at most 350 characters',
                        }),
                      ).annotate({ description: 'maxLength 350 text' }),
                    ).annotate({ description: 'ATM Service Description' }),
                  ),
                  Address: Schema.StructWithRest(
                    Schema.Struct({
                      BuildingNumberOrName: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({
                          description:
                            'Number or Name that identifies the position of a building on a street',
                        }),
                      ),
                      Country: Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
                        description: 'Nation with its own government',
                      }),
                      CountrySubDivision: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 35, {
                            expected: 'a string of at most 35 characters',
                          }),
                        ).annotate({
                          description:
                            'Identifies a subdivision of a country such as state, region, county',
                        }),
                      ),
                      OptionalAddressField: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 350, {
                            expected: 'a string of at most 350 characters',
                          }),
                        ).annotate({ description: 'Directions for customers' }),
                      ),
                      PostCode: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 16, {
                          expected: 'a string of at most 16 characters',
                        }),
                      ).annotate({
                        description:
                          'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                      }),
                      StreetName: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 70, {
                          expected: 'a string of at most 70 characters',
                        }),
                      ).annotate({ description: 'Name of a street or thoroughfare' }),
                      TownName: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 35, {
                            expected: 'a string of at most 35 characters',
                          }),
                        ).annotate({
                          description:
                            'Name of a built-up area, with defined boundaries, and a local government',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'BuildingNumberOrName',
                            'Country',
                            'CountrySubDivision',
                            'OptionalAddressField',
                            'PostCode',
                            'StreetName',
                            'TownName',
                          ].includes(key),
                        ),
                      ),
                    )
                    .annotate({ description: 'Postal Address' }),
                  BranchIdentification: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({
                      description:
                        'Unique and unambiguous identification of a retail branch of a financial institution',
                    }),
                  ),
                  Currency: Schema.Array(
                    Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
                      description: 'Active or Historic Currency Code',
                    }),
                  )
                    .check(Schema.isMinLength(1), Schema.isUnique())
                    .annotate({ description: 'Defines currency type available for dispense' }),
                  GeographicLocation: Schema.StructWithRest(
                    Schema.Struct({
                      Latitude: Schema.String.check(
                        Schema.isPattern(/^-?\d{1,3}\.\d{1,8}$/),
                      ).annotate({
                        description: 'The Latitude measured in decimal format according to ISO 213',
                      }),
                      Longitude: Schema.String.check(
                        Schema.isPattern(/^-?\d{1,3}\.\d{1,8}$/),
                      ).annotate({
                        description:
                          'The longitude measured in decimal format according to ISO 213',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['Latitude', 'Longitude'].includes(key)),
                      ),
                    )
                    .annotate({ description: 'Geographic Coordinates' }),
                  LocationCategory: Schema.optionalKey(
                    Schema.Literals([
                      'Airport',
                      'BankSpecialisedOutlet',
                      'BranchExternal',
                      'BranchInternal',
                      'BranchLobby',
                      'BureauDeChange',
                      'CoachStation',
                      'CommercialSpaceInternal',
                      'ConvenienceStore',
                      'ExhibitionCentre',
                      'FactoryOrOffice',
                      'FillingStation',
                      'FinancialInstitution',
                      'GovernmentOffice',
                      'Hospital',
                      'Hotel',
                      'KioskPod',
                      'LeisureCentre',
                      'PleasurePark',
                      'PublicHouse',
                      'RailwayStation',
                      'RemoteUnit',
                      'RetailerDepartmentStore',
                      'RetailerOutlet',
                      'SeaportTerminal',
                      'ServiceStation',
                      'ShoppingCentreExternal',
                      'ShoppingCentreInternal',
                      'StorageDepot',
                      'SupermarketExternal',
                      'SupermarketInternal',
                      'UndergroundRailwayStation',
                      'UniversityOrCollege',
                    ]).annotate({ description: 'Indicates the environment of the ATM' }),
                  ),
                  MinimumValueDispensed: Schema.optionalKey(
                    Schema.Literals(['£5', '£10', '£20', '£50', '£100']).annotate({
                      description: 'Minimum currency denominations usually available',
                    }),
                  ),
                  Organisation: Schema.StructWithRest(
                    Schema.Struct({
                      Brand: Schema.StructWithRest(
                        Schema.Struct({
                          TrademarkID: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 35, {
                              expected: 'a string of at most 35 characters',
                            }),
                          ).annotate({
                            description:
                              'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                          }),
                          TrademarkIPOCode: Schema.Literals(['UK', 'EU']).annotate({
                            description:
                              'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                          }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['TrademarkID', 'TrademarkIPOCode'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'Brand' }),
                      ParentOrganisation: Schema.StructWithRest(
                        Schema.Struct({
                          BIC: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/),
                            ).annotate({ description: 'The BIC from the organisation' }),
                          ),
                          LEI: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(/^[A-Z0-9]{18,18}[0-9]{2,2}$/),
                            ).annotate({ description: 'The LEI ID of the organisation' }),
                          ),
                          OrganisationName: Schema.StructWithRest(
                            Schema.Struct({
                              LegalName: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 35, {
                                  expected: 'a string of at most 35 characters',
                                }),
                              ).annotate({ description: 'Legal Name of the organisation' }),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['LegalName'].includes(key)),
                              ),
                            )
                            .annotate({ description: 'Organisation Name' }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      )
                        .check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['BIC', 'LEI', 'OrganisationName'].includes(key),
                            ),
                          ),
                        )
                        .annotate({ description: 'Parent organisation' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['Brand', 'ParentOrganisation'].includes(key),
                        ),
                      ),
                    )
                    .annotate({ description: 'Organisation' }),
                  SiteID: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({ description: 'Site identifying code, where ATM is located' }),
                  ),
                  SiteName: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 35, {
                        expected: 'a string of at most 35 characters',
                      }),
                    ).annotate({ description: 'Site identifying name, where ATM is located' }),
                  ),
                  SupportedLanguages: Schema.Array(
                    Schema.String.annotate({ description: 'must be ISO 693-2 codes' }),
                  )
                    .check(Schema.isMinLength(1))
                    .annotate({ description: 'Languages that the ATM supports' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'ATMID',
                      'ATMServices',
                      'AccessibilityTypes',
                      'AdditionalATMServices',
                      'Address',
                      'BranchIdentification',
                      'Currency',
                      'GeographicLocation',
                      'LocationCategory',
                      'MinimumValueDispensed',
                      'Organisation',
                      'SiteID',
                      'SiteName',
                      'SupportedLanguages',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            meta: Schema.StructWithRest(
              Schema.Struct({
                Agreement: Schema.Literal(
                  'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
                ),
                LastUpdated: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                License: Schema.Literal('https://www.openbanking.org.uk/open-licence').annotate({
                  description: 'Open Banking License',
                }),
                TermsOfUse: Schema.Literal('https://www.openbanking.org.uk/terms').annotate({
                  description: 'Open Banking Terms of Use',
                }),
                TotalResults: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['Agreement', 'LastUpdated', 'License', 'TermsOfUse', 'TotalResults'].includes(
                    key,
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['data', 'meta'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAtms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
