import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const atmsRouter = t.router({
  getAtms: t.procedure
    .output(
      v.strictObject({
        data: v.array(
          v.strictObject({
            ATMID: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
              v.description('ATM terminal device identification for the acquirer and the issuer'),
            ),
            ATMServices: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Information about ATM services'),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description('Information about ATM services'),
            ),
            AccessibilityTypes: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('Information about the accessibility'),
                    ),
                  ),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('Information about the accessibility'),
              ),
            ),
            AdditionalATMServices: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                    v.description('maxLength 350 text'),
                  ),
                ),
                v.description('ATM Service Description'),
              ),
            ),
            Address: v.pipe(
              v.strictObject({
                BuildingNumberOrName: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                    v.description(
                      'Number or Name that identifies the position of a building on a street',
                    ),
                  ),
                ),
                Country: v.pipe(
                  v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
                  v.description('Nation with its own government'),
                ),
                CountrySubDivision: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                    v.description(
                      'Identifies a subdivision of a country such as state, region, county',
                    ),
                  ),
                ),
                OptionalAddressField: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                    v.description('Directions for customers'),
                  ),
                ),
                PostCode: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                  v.description(
                    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                  ),
                ),
                StreetName: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                  v.description('Name of a street or thoroughfare'),
                ),
                TownName: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                    v.description(
                      'Name of a built-up area, with defined boundaries, and a local government',
                    ),
                  ),
                ),
              }),
              v.description('Postal Address'),
            ),
            BranchIdentification: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                v.description(
                  'Unique and unambiguous identification of a retail branch of a financial institution',
                ),
              ),
            ),
            Currency: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                    v.description('Active or Historic Currency Code'),
                  ),
                ),
                v.minLength(1),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description('Defines currency type available for dispense'),
            ),
            GeographicLocation: v.pipe(
              v.strictObject({
                Latitude: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,8}$/)),
                  v.description('The Latitude measured in decimal format according to ISO 213'),
                ),
                Longitude: v.pipe(
                  v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,8}$/)),
                  v.description('The longitude measured in decimal format according to ISO 213'),
                ),
              }),
              v.description('Geographic Coordinates'),
            ),
            LocationCategory: v.optional(
              v.pipe(
                v.picklist([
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
                ]),
                v.description('Indicates the environment of the ATM'),
              ),
            ),
            MinimumValueDispensed: v.optional(
              v.pipe(
                v.picklist(['£5', '£10', '£20', '£50', '£100']),
                v.description('Minimum currency denominations usually available'),
              ),
            ),
            Organisation: v.pipe(
              v.strictObject({
                Brand: v.pipe(
                  v.strictObject({
                    TrademarkID: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                      v.description(
                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                      ),
                    ),
                    TrademarkIPOCode: v.pipe(
                      v.picklist(['UK', 'EU']),
                      v.description(
                        'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                      ),
                    ),
                  }),
                  v.description('Brand'),
                ),
                ParentOrganisation: v.pipe(
                  v.strictObject({
                    BIC: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)),
                        v.description('The BIC from the organisation'),
                      ),
                    ),
                    LEI: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)),
                        v.description('The LEI ID of the organisation'),
                      ),
                    ),
                    OrganisationName: v.pipe(
                      v.strictObject({
                        LegalName: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                          v.description('Legal Name of the organisation'),
                        ),
                      }),
                      v.description('Organisation Name'),
                    ),
                  }),
                  v.description('Parent organisation'),
                ),
              }),
              v.description('Organisation'),
            ),
            SiteID: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                v.description('Site identifying code, where ATM is located'),
              ),
            ),
            SiteName: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                v.description('Site identifying name, where ATM is located'),
              ),
            ),
            SupportedLanguages: v.pipe(
              v.pipe(
                v.array(v.pipe(v.string(), v.description('must be ISO 693-2 codes'))),
                v.minLength(1),
              ),
              v.description('Languages that the ATM supports'),
            ),
          }),
        ),
        meta: v.strictObject({
          Agreement: v.literal(
            'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
          ),
          LastUpdated: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          License: v.pipe(
            v.literal('https://www.openbanking.org.uk/open-licence'),
            v.description('Open Banking License'),
          ),
          TermsOfUse: v.pipe(
            v.literal('https://www.openbanking.org.uk/terms'),
            v.description('Open Banking Terms of Use'),
          ),
          TotalResults: v.pipe(v.number(), v.integer()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headAtms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
