import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const branchesRouter = t.router({
  getBranches: t.procedure
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            ATMAtBranch: z
              .boolean()
              .meta({ description: 'Indicated whether an ATM is at the branch' }),
            AccessibilityTypes: z
              .enum([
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
              ])
              .meta({ description: 'Information about the accessibility' })
              .exactOptional(),
            Address: z
              .strictObject({
                BuildingNumberOrName: z
                  .string()
                  .min(1)
                  .max(350)
                  .meta({
                    description:
                      'Number or Name that identifies the position of a building on a street',
                  })
                  .exactOptional(),
                Country: z
                  .string()
                  .regex(/[A-Z]{2}/)
                  .meta({ description: 'Nation with its own government' }),
                CountrySubDivision: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Identifies a subdivision of a country such as state, region, county',
                  })
                  .exactOptional(),
                OptionalAddressField: z
                  .string()
                  .min(1)
                  .max(350)
                  .meta({ description: 'Directions for customers' })
                  .exactOptional(),
                PostCode: z
                  .string()
                  .min(1)
                  .max(16)
                  .meta({
                    description:
                      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail',
                  })
                  .exactOptional(),
                StreetName: z
                  .string()
                  .min(1)
                  .max(70)
                  .meta({ description: 'Name of a street or thoroughfare' })
                  .exactOptional(),
                TownName: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Name of a built-up area, with defined boundaries, and a local government',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Postal Address' }),
            AlternatePhone: z
              .array(
                z
                  .strictObject({
                    AlternateTelephoneNumber: z
                      .string()
                      .regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
                      .meta({
                        description:
                          'Collection of information that identifies a phone number, as defined by telecom services.',
                      })
                      .exactOptional(),
                    AlternateTelephoneNumberDescription: z
                      .string()
                      .min(1)
                      .max(35)
                      .meta({ description: 'Description of the telephone number' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Alternative Phone Number' }),
              )
              .exactOptional(),
            ArrivalTime: z
              .string()
              .regex(
                /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
              )
              .meta({ description: 'Time that the mobile branch is scheduled to arrive' })
              .exactOptional(),
            BranchDescription: z
              .string()
              .min(1)
              .max(140)
              .meta({ description: 'Description of the branch' })
              .exactOptional(),
            BranchFacilitiesName: z
              .array(
                z
                  .enum([
                    'BusinessITSupport',
                    'CollectionLockers',
                    'MeetingRooms',
                    'Parking',
                    'Wifi',
                  ])
                  .meta({ description: 'Information about branch facilities' }),
              )
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Information about branch facilities' })
              .exactOptional(),
            BranchIdentification: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description:
                  'Unique and unambiguous identification of a retail branch of a financial institution',
              }),
            BranchMediatedServiceName: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'Information about mediated branch facilities' }),
              )
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Information about mediated branch facilities' })
              .exactOptional(),
            BranchName: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description:
                  'Name by which a party is known and which is usually used to identify that party',
              })
              .exactOptional(),
            BranchOtherFacilities: z
              .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
              .meta({ description: 'Any other facilities not mentioned in BranchFacilitiesName' })
              .exactOptional(),
            BranchOtherMediatedServices: z
              .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
              .meta({ description: 'Mediated Services not described in BranchMediatedServiceName' })
              .exactOptional(),
            BranchOtherSelfServices: z
              .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
              .meta({ description: 'Self Services not described in BranchSelfServeServiceName' })
              .exactOptional(),
            BranchPhoto: z
              .url()
              .meta({ description: 'Image related to the branch' })
              .exactOptional(),
            BranchSelfServeServiceName: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'Information about self service branch services' }),
              )
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
            BranchType: z
              .enum(['Physical', 'Mobile'])
              .meta({ description: 'Information on the type of branch' }),
            CustomerSegment: z
              .array(
                z
                  .enum([
                    'Business',
                    'Corporate',
                    'Personal',
                    'Premier',
                    'Private',
                    'Select',
                    'SME',
                    'Wealth',
                  ])
                  .meta({ description: 'Customer segment which the branch is able to service' }),
              )
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Customer segment which the branch is able to service' }),
            DaysOfTheWeek: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description:
                  'Description on when the mobile branch is available. e.g. The weekend of Glastonbury festival; or Mondays and during the shrimp season also Wednesdays',
              })
              .exactOptional(),
            DepartureTime: z
              .string()
              .regex(
                /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
              )
              .meta({ description: 'Time that the mobile branch is scheduled to depart' })
              .exactOptional(),
            FaxNumber: z
              .array(
                z
                  .string()
                  .regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
                  .meta({
                    description:
                      'Collection of information that identifies a phone number, as defined by telecom services.',
                  }),
              )
              .meta({
                description:
                  'Collection of information that identifies a FAX number, as defined by telecom services.',
              })
              .exactOptional(),
            GeographicLocation: z
              .strictObject({
                Latitude: z
                  .string()
                  .regex(/^-?\d{1,3}\.\d{1,8}$/)
                  .meta({
                    description: 'The Latitude measured in decimal format according to ISO 213',
                  }),
                Longitude: z
                  .string()
                  .regex(/^-?\d{1,3}\.\d{1,8}$/)
                  .meta({
                    description: 'The longitude measured in decimal format according to ISO 213',
                  }),
              })
              .meta({ description: 'Geographic Coordinates' })
              .exactOptional(),
            OpeningTimes: z
              .array(
                z.object({
                  ClosingTime: z
                    .string()
                    .regex(
                      /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                    )
                    .meta({
                      description:
                        'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                    }),
                  OpeningDay: z
                    .enum([
                      'Monday',
                      'Tuesday',
                      'Wednesday',
                      'Thursday',
                      'Friday',
                      'Saturday',
                      'Sunday',
                      'Public and Bank Holiday',
                    ])
                    .meta({ description: 'Day of the week' }),
                  OpeningTime: z
                    .string()
                    .regex(
                      /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                    )
                    .meta({
                      description:
                        'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                    }),
                  UnavailableFinishTime: z
                    .string()
                    .regex(
                      /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                    )
                    .meta({
                      description:
                        'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                    })
                    .exactOptional(),
                  UnavailableStartTime: z
                    .string()
                    .regex(
                      /^(([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9].\d{3})|(^24:00:00\.000)(?:Z|[+-](?:2[0-3]|[01][0-9]):[0-5][0-9])?$/,
                    )
                    .meta({
                      description:
                        'ISOTime, local time hh:mm:ss.sss or time in utc hh:mm:ss.sssZ or time with timezone hh:mm:ss.sss+hh:mm hh:mm:ss.sss-hh:mm',
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({ description: 'Branch Opening Times' }),
            Organisation: z
              .strictObject({
                Brand: z
                  .strictObject({
                    TrademarkID: z
                      .string()
                      .min(1)
                      .max(35)
                      .meta({
                        description:
                          'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                      }),
                    TrademarkIPOCode: z
                      .enum(['UK', 'EU'])
                      .meta({
                        description:
                          'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                      }),
                  })
                  .meta({ description: 'Brand' }),
                ParentOrganisation: z
                  .strictObject({
                    BIC: z
                      .string()
                      .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                      .meta({ description: 'The BIC from the organisation' })
                      .exactOptional(),
                    LEI: z
                      .string()
                      .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                      .meta({ description: 'The LEI ID of the organisation' })
                      .exactOptional(),
                    OrganisationName: z
                      .strictObject({
                        LegalName: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({ description: 'Legal Name of the organisation' }),
                      })
                      .meta({ description: 'Organisation Name' }),
                  })
                  .meta({ description: 'Parent organisation' }),
              })
              .meta({ description: 'Organisation' }),
            ParkingLocation: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'Place where the mobile branch is located, such as between the news agent and the church.',
              })
              .exactOptional(),
            PlannedBranchClosure: z
              .array(
                z
                  .strictObject({
                    EndDate: z
                      .string()
                      .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                      .meta({
                        description:
                          'Date when a branch is due to re-open following temporary closure',
                      })
                      .exactOptional(),
                    StartDate: z
                      .string()
                      .regex(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                      .meta({
                        description:
                          'Date when a branch is due to close temporarily or permanently',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Planned branch closure' }),
              )
              .exactOptional(),
            StopName: z
              .string()
              .min(1)
              .max(15)
              .meta({ description: 'Name of the stop of the mobile branch' })
              .exactOptional(),
            TelephoneNumber: z
              .string()
              .regex(/^[+][0-9]{1,3}-[0-9()+-]{1,30}$/)
              .meta({
                description:
                  'Collection of information that identifies a phone number, as defined by telecom services.',
              }),
          }),
        ),
        meta: z.strictObject({
          Agreement: z.literal(
            'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
          ),
          LastUpdated: z.iso.datetime({ offset: true }),
          License: z
            .literal('https://www.openbanking.org.uk/open-licence')
            .meta({ description: 'Open Banking License' }),
          TermsOfUse: z
            .literal('https://www.openbanking.org.uk/terms')
            .meta({ description: 'Open Banking Terms of Use' }),
          TotalResults: z.int(),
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
