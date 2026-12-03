import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const branchesRouter = t.router({
  getBranches: t.procedure
    .output(
      v.strictObject({
        data: v.array(
          v.strictObject({
            ATMAtBranch: v.pipe(
              v.boolean(),
              v.description('Indicated whether an ATM is at the branch'),
            ),
            AccessibilityTypes: v.optional(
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
                PostCode: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                    v.description(
                      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                    ),
                  ),
                ),
                StreetName: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                    v.description('Name of a street or thoroughfare'),
                  ),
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
            AlternatePhone: v.optional(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      AlternateTelephoneNumber: v.pipe(
                        v.pipe(v.string(), v.regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)),
                        v.description(
                          'Collection of information that identifies a phone number, as defined by telecom services.',
                        ),
                      ),
                      AlternateTelephoneNumberDescription: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                        v.description('Description of the telephone number'),
                      ),
                    }),
                  ),
                  v.description('Alternative Phone Number'),
                ),
              ),
            ),
            ArrivalTime: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                  ),
                ),
                v.description('Time that the mobile branch is scheduled to arrive'),
              ),
            ),
            BranchDescription: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
                v.description('Description of the branch'),
              ),
            ),
            BranchFacilitiesName: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'BusinessITSupport',
                        'CollectionLockers',
                        'MeetingRooms',
                        'Parking',
                        'Wifi',
                      ]),
                      v.description('Information about branch facilities'),
                    ),
                  ),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('Information about branch facilities'),
              ),
            ),
            BranchIdentification: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
              v.description(
                'Unique and unambiguous identification of a retail branch of a financial institution',
              ),
            ),
            BranchMediatedServiceName: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'BureauDeChange',
                        'BusinessCounter',
                        'CardIssuanceFacility',
                        'CounterServices',
                        'DriveThru',
                        'MortgageAdvisor',
                        'NightSafe',
                        'OnDemandCurrency',
                        'PremierCounter',
                        'VideoBanking',
                        'WheelChairAccess',
                      ]),
                      v.description('Information about mediated branch facilities'),
                    ),
                  ),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('Information about mediated branch facilities'),
              ),
            ),
            BranchName: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                v.description(
                  'Name by which a party is known and which is usually used to identify that party',
                ),
              ),
            ),
            BranchOtherFacilities: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                    v.description('maxLength 350 text'),
                  ),
                ),
                v.description('Any other facilities not mentioned in BranchFacilitiesName'),
              ),
            ),
            BranchOtherMediatedServices: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                    v.description('maxLength 350 text'),
                  ),
                ),
                v.description('Mediated Services not described in BranchMediatedServiceName'),
              ),
            ),
            BranchOtherSelfServices: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                    v.description('maxLength 350 text'),
                  ),
                ),
                v.description('Self Services not described in BranchSelfServeServiceName'),
              ),
            ),
            BranchPhoto: v.optional(
              v.pipe(v.pipe(v.string(), v.url()), v.description('Image related to the branch')),
            ),
            BranchSelfServeServiceName: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
                      'AccountVerificationService',
                      'AssistedServiceCounter',
                      'BusinessDepositTerminal',
                      'CashChequeDepositMachineCoin',
                      'CashChequeDepositMachineNoCoin',
                      'ExternalAtmAudio',
                      'ExternalAtmNoAudio',
                      'ExternalQuickServicePoint',
                      'InternalAtmAudio',
                      'InternalAtmNoAudio',
                      'InternalQuickServicePoint',
                      'LodgementDevice',
                      'OnlineBankingPoint',
                      'QuickDeposit',
                      'SaturdayCounterService',
                      'SelfServiceAccountOpening',
                      'StatementPrinter',
                    ]),
                    v.description('Information about self service branch services'),
                  ),
                ),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            BranchType: v.pipe(
              v.picklist(['Physical', 'Mobile']),
              v.description('Information on the type of branch'),
            ),
            CustomerSegment: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
                      'Business',
                      'Corporate',
                      'Personal',
                      'Premier',
                      'Private',
                      'Select',
                      'SME',
                      'Wealth',
                    ]),
                    v.description('Customer segment which the branch is able to service'),
                  ),
                ),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description('Customer segment which the branch is able to service'),
            ),
            DaysOfTheWeek: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                v.description(
                  'Description on when the mobile branch is available. e.g. The weekend of Glastonbury festival; or Mondays and during the shrimp season also Wednesdays',
                ),
              ),
            ),
            DepartureTime: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                  ),
                ),
                v.description('Time that the mobile branch is scheduled to depart'),
              ),
            ),
            FaxNumber: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)),
                    v.description(
                      'Collection of information that identifies a phone number, as defined by telecom services.',
                    ),
                  ),
                ),
                v.description(
                  'Collection of information that identifies a FAX number, as defined by telecom services.',
                ),
              ),
            ),
            GeographicLocation: v.optional(
              v.pipe(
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
            ),
            OpeningTimes: v.pipe(
              v.pipe(
                v.array(
                  v.object({
                    ClosingTime: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                        ),
                      ),
                      v.description(
                        'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                      ),
                    ),
                    OpeningDay: v.pipe(
                      v.picklist([
                        'Monday',
                        'Tuesday',
                        'Wednesday',
                        'Thursday',
                        'Friday',
                        'Saturday',
                        'Sunday',
                        'Public and Bank Holiday',
                      ]),
                      v.description('Day of the week'),
                    ),
                    OpeningTime: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                        ),
                      ),
                      v.description(
                        'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                      ),
                    ),
                    UnavailableFinishTime: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                          ),
                        ),
                        v.description(
                          'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                        ),
                      ),
                    ),
                    UnavailableStartTime: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                          ),
                        ),
                        v.description(
                          'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                        ),
                      ),
                    ),
                  }),
                ),
                v.minLength(1),
              ),
              v.description('Branch Opening Times'),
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
            ParkingLocation: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description(
                  'Place where the mobile branch is located, such as between the news agent and the church.',
                ),
              ),
            ),
            PlannedBranchClosure: v.optional(
              v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({
                      EndDate: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/),
                        ),
                        v.description(
                          'Date when a branch is due to re-open following temporary closure',
                        ),
                      ),
                      StartDate: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/),
                        ),
                        v.description(
                          'Date when a branch is due to close temporarily or permanently',
                        ),
                      ),
                    }),
                  ),
                  v.description('Planned branch closure'),
                ),
              ),
            ),
            StopName: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(15)),
                v.description('Name of the stop of the mobile branch'),
              ),
            ),
            TelephoneNumber: v.pipe(
              v.pipe(v.string(), v.regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)),
              v.description(
                'Collection of information that identifies a phone number, as defined by telecom services.',
              ),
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
  headBranches: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
