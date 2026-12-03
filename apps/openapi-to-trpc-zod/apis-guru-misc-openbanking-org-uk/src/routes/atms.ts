import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const atmsRouter = t.router({
  getAtms: t.procedure
    .output(
      z.strictObject({
        data: z.array(
          z.strictObject({
            ATMID: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description: 'ATM terminal device identification for the acquirer and the issuer',
              }),
            ATMServices: z
              .array(
                z
                  .enum([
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
                  ])
                  .meta({ description: 'Information about ATM services' }),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Information about ATM services' }),
            AccessibilityTypes: z
              .array(
                z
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
                  .meta({ description: 'Information about the accessibility' }),
              )
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Information about the accessibility' })
              .exactOptional(),
            AdditionalATMServices: z
              .array(z.string().min(1).max(350).meta({ description: 'maxLength 350 text' }))
              .meta({ description: 'ATM Service Description' })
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
                  }),
                StreetName: z
                  .string()
                  .min(1)
                  .max(70)
                  .meta({ description: 'Name of a street or thoroughfare' }),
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
            BranchIdentification: z
              .string()
              .min(1)
              .max(35)
              .meta({
                description:
                  'Unique and unambiguous identification of a retail branch of a financial institution',
              })
              .exactOptional(),
            Currency: z
              .array(
                z
                  .string()
                  .regex(/[A-Z]{3}/)
                  .meta({ description: 'Active or Historic Currency Code' }),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .meta({ description: 'Defines currency type available for dispense' }),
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
              .meta({ description: 'Geographic Coordinates' }),
            LocationCategory: z
              .enum([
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
              ])
              .meta({ description: 'Indicates the environment of the ATM' })
              .exactOptional(),
            MinimumValueDispensed: z
              .enum(['£5', '£10', '£20', '£50', '£100'])
              .meta({ description: 'Minimum currency denominations usually available' })
              .exactOptional(),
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
            SiteID: z
              .string()
              .min(1)
              .max(35)
              .meta({ description: 'Site identifying code, where ATM is located' })
              .exactOptional(),
            SiteName: z
              .string()
              .min(1)
              .max(35)
              .meta({ description: 'Site identifying name, where ATM is located' })
              .exactOptional(),
            SupportedLanguages: z
              .array(z.string().meta({ description: 'must be ISO 693-2 codes' }))
              .min(1)
              .meta({ description: 'Languages that the ATM supports' }),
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
  headAtms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
