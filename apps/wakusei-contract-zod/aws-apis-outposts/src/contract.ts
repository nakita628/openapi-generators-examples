import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddressLine1Schema,
  AddressLine2Schema,
  AddressLine3Schema,
  AssetStateSchema,
  AvailabilityZoneIdSchema,
  AvailabilityZoneSchema,
  CancelOrderOutputSchema,
  CatalogItemClassSchema,
  CitySchema,
  ContactNameSchema,
  ContactPhoneNumberSchema,
  CountryCodeSchema,
  CreateOrderOutputSchema,
  CreateOutpostOutputSchema,
  CreateSiteOutputSchema,
  DeleteOutpostOutputSchema,
  DeleteSiteOutputSchema,
  DistrictOrCountySchema,
  FamilySchema,
  FiberOpticCableTypeSchema,
  GetCatalogItemOutputSchema,
  GetConnectionResponseSchema,
  GetOrderOutputSchema,
  GetOutpostInstanceTypesOutputSchema,
  GetOutpostOutputSchema,
  GetSiteAddressOutputSchema,
  GetSiteOutputSchema,
  HostIdSchema,
  LifeCycleStatusSchema,
  LineItemRequestSchema,
  ListAssetsOutputSchema,
  ListCatalogItemsOutputSchema,
  ListOrdersOutputSchema,
  ListOutpostsOutputSchema,
  ListSitesOutputSchema,
  ListTagsForResourceResponseSchema,
  MaximumSupportedWeightLbsSchema,
  MunicipalitySchema,
  OpticalStandardSchema,
  PostalCodeSchema,
  PowerConnectorSchema,
  PowerDrawKvaSchema,
  PowerFeedDropSchema,
  PowerPhaseSchema,
  StartConnectionResponseSchema,
  StateOrRegionSchema,
  SupportedStorageEnumSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateOutpostOutputSchema,
  UpdateSiteAddressOutputSchema,
  UpdateSiteOutputSchema,
  UpdateSiteRackPhysicalPropertiesOutputSchema,
  UplinkCountSchema,
  UplinkGbpsSchema,
} from './components'

export const contract = {
  postOrdersOrderIdCancel: oc
    .route({
      method: 'POST',
      path: '/orders/{OrderId}/cancel',
      description: 'Cancels the specified order for an Outpost.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OrderId: z
          .string()
          .regex(/oo-[a-f0-9]{17}$/)
          .min(1)
          .max(20),
      }),
    )
    .output(CancelOrderOutputSchema),
  postOrders: oc
    .route({
      method: 'POST',
      path: '/orders',
      description: 'Creates an order for an Outpost.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OutpostIdentifier: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180)
          .meta({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
        LineItems: z
          .array(LineItemRequestSchema)
          .min(1)
          .max(20)
          .meta({ description: 'The line items that make up the order.' }),
        PaymentOption: z
          .enum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'])
          .meta({ description: 'The payment option.' }),
        PaymentTerm: z
          .enum(['THREE_YEARS', 'ONE_YEAR'])
          .meta({ description: 'The payment terms.' })
          .exactOptional(),
      }),
    )
    .output(CreateOrderOutputSchema),
  getOutposts: oc
    .route({
      method: 'GET',
      path: '/outposts',
      description:
        '<p>Lists the Outposts for your Amazon Web Services account.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        LifeCycleStatusFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LifeCycleStatusSchema).min(1).max(5),
          )
          .exactOptional(),
        AvailabilityZoneFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AvailabilityZoneSchema).min(1).max(5),
          )
          .exactOptional(),
        AvailabilityZoneIdFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AvailabilityZoneIdSchema).min(1).max(5),
          )
          .exactOptional(),
      }),
    )
    .output(ListOutpostsOutputSchema),
  postOutposts: oc
    .route({
      method: 'POST',
      path: '/outposts',
      description:
        '<p>Creates an Outpost.</p> <p>You can specify either an Availability one or an AZ ID.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the Outpost.' }),
        Description: z
          .string()
          .regex(/^[\S ]*$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The description of the Outpost.' })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
        AvailabilityZone: z
          .string()
          .regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The Availability Zone.' })
          .exactOptional(),
        AvailabilityZoneId: z
          .string()
          .regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the Availability Zone.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the Outpost.' })
          .exactOptional(),
        SupportedHardwareType: z
          .enum(['RACK', 'SERVER'])
          .meta({ description: ' The type of hardware for this Outpost. ' })
          .exactOptional(),
      }),
    )
    .output(CreateOutpostOutputSchema),
  getSites: oc
    .route({
      method: 'GET',
      path: '/sites',
      description:
        '<p>Lists the Outpost sites for your Amazon Web Services account. Use filters to return specific results.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        OperatingAddressCountryCodeFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CountryCodeSchema),
          )
          .exactOptional(),
        OperatingAddressStateOrRegionFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StateOrRegionSchema),
          )
          .exactOptional(),
        OperatingAddressCityFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CitySchema),
          )
          .exactOptional(),
      }),
    )
    .output(ListSitesOutputSchema),
  postSites: oc
    .route({
      method: 'POST',
      path: '/sites',
      description: ' Creates a site for an Outpost. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The name of the site.' }),
        Description: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(1001)
          .meta({ description: 'The description of the site.' })
          .exactOptional(),
        Notes: z
          .string()
          .regex(/^[\S \n]+$/)
          .min(1)
          .max(2000)
          .meta({
            description:
              'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tags to apply to a site. ' })
          .exactOptional(),
        OperatingAddress: z
          .object({
            ContactName: z
              .intersection(
                ContactNameSchema,
                z.any().meta({ description: 'The name of the contact.' }),
              )
              .exactOptional(),
            ContactPhoneNumber: z
              .intersection(
                ContactPhoneNumberSchema,
                z.any().meta({ description: 'The phone number of the contact.' }),
              )
              .exactOptional(),
            AddressLine1: z
              .intersection(
                AddressLine1Schema,
                z.any().meta({ description: 'The first line of the address.' }),
              )
              .exactOptional(),
            AddressLine2: z
              .intersection(
                AddressLine2Schema,
                z.any().meta({ description: 'The second line of the address.' }),
              )
              .exactOptional(),
            AddressLine3: z
              .intersection(
                AddressLine3Schema,
                z.any().meta({ description: 'The third line of the address.' }),
              )
              .exactOptional(),
            City: z
              .intersection(CitySchema, z.any().meta({ description: 'The city for the address.' }))
              .exactOptional(),
            StateOrRegion: z
              .intersection(
                StateOrRegionSchema,
                z.any().meta({ description: 'The state for the address.' }),
              )
              .exactOptional(),
            DistrictOrCounty: z
              .intersection(
                DistrictOrCountySchema,
                z.any().meta({ description: 'The district or county for the address.' }),
              )
              .exactOptional(),
            PostalCode: z
              .intersection(
                PostalCodeSchema,
                z.any().meta({ description: 'The postal code for the address.' }),
              )
              .exactOptional(),
            CountryCode: z
              .intersection(
                CountryCodeSchema,
                z
                  .any()
                  .meta({ description: 'The ISO-3166 two-letter country code for the address.' }),
              )
              .exactOptional(),
            Municipality: z
              .intersection(
                MunicipalitySchema,
                z.any().meta({ description: 'The municipality for the address.' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Information about an address. ' })
          .exactOptional(),
        ShippingAddress: z
          .object({
            ContactName: z
              .intersection(
                ContactNameSchema,
                z.any().meta({ description: 'The name of the contact.' }),
              )
              .exactOptional(),
            ContactPhoneNumber: z
              .intersection(
                ContactPhoneNumberSchema,
                z.any().meta({ description: 'The phone number of the contact.' }),
              )
              .exactOptional(),
            AddressLine1: z
              .intersection(
                AddressLine1Schema,
                z.any().meta({ description: 'The first line of the address.' }),
              )
              .exactOptional(),
            AddressLine2: z
              .intersection(
                AddressLine2Schema,
                z.any().meta({ description: 'The second line of the address.' }),
              )
              .exactOptional(),
            AddressLine3: z
              .intersection(
                AddressLine3Schema,
                z.any().meta({ description: 'The third line of the address.' }),
              )
              .exactOptional(),
            City: z
              .intersection(CitySchema, z.any().meta({ description: 'The city for the address.' }))
              .exactOptional(),
            StateOrRegion: z
              .intersection(
                StateOrRegionSchema,
                z.any().meta({ description: 'The state for the address.' }),
              )
              .exactOptional(),
            DistrictOrCounty: z
              .intersection(
                DistrictOrCountySchema,
                z.any().meta({ description: 'The district or county for the address.' }),
              )
              .exactOptional(),
            PostalCode: z
              .intersection(
                PostalCodeSchema,
                z.any().meta({ description: 'The postal code for the address.' }),
              )
              .exactOptional(),
            CountryCode: z
              .intersection(
                CountryCodeSchema,
                z
                  .any()
                  .meta({ description: 'The ISO-3166 two-letter country code for the address.' }),
              )
              .exactOptional(),
            Municipality: z
              .intersection(
                MunicipalitySchema,
                z.any().meta({ description: 'The municipality for the address.' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Information about an address. ' })
          .exactOptional(),
        RackPhysicalProperties: z
          .object({
            PowerDrawKva: z
              .intersection(
                PowerDrawKvaSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The power draw available at the hardware placement position for the rack. ',
                  }),
              )
              .exactOptional(),
            PowerPhase: z
              .intersection(
                PowerPhaseSchema,
                z
                  .any()
                  .meta({ description: 'The power option that you can provide for hardware.' }),
              )
              .exactOptional(),
            PowerConnector: z
              .intersection(
                PowerConnectorSchema,
                z.any().meta({ description: 'The power connector for the hardware. ' }),
              )
              .exactOptional(),
            PowerFeedDrop: z
              .intersection(
                PowerFeedDropSchema,
                z.any().meta({ description: 'The position of the power feed.' }),
              )
              .exactOptional(),
            UplinkGbps: z
              .intersection(
                UplinkGbpsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The uplink speed the rack supports for the connection to the Region. ',
                  }),
              )
              .exactOptional(),
            UplinkCount: z
              .intersection(
                UplinkCountSchema,
                z.any().meta({ description: 'The number of uplinks each Outpost network device.' }),
              )
              .exactOptional(),
            FiberOpticCableType: z
              .intersection(
                FiberOpticCableTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The type of fiber used to attach the Outpost to the network. ',
                  }),
              )
              .exactOptional(),
            OpticalStandard: z
              .intersection(
                OpticalStandardSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
                  }),
              )
              .exactOptional(),
            MaximumSupportedWeightLbs: z
              .intersection(
                MaximumSupportedWeightLbsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSiteOutputSchema),
  getOutpostsOutpostId: oc
    .route({
      method: 'GET',
      path: '/outposts/{OutpostId}',
      description: 'Gets information about the specified Outpost.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    )
    .output(GetOutpostOutputSchema),
  deleteOutpostsOutpostId: oc
    .route({
      method: 'DELETE',
      path: '/outposts/{OutpostId}',
      description: 'Deletes the specified Outpost.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    )
    .output(DeleteOutpostOutputSchema),
  patchOutpostsOutpostId: oc
    .route({
      method: 'PATCH',
      path: '/outposts/{OutpostId}',
      description: ' Updates an Outpost. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the Outpost.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/^[\S ]*$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The description of the Outpost.' })
          .exactOptional(),
        SupportedHardwareType: z
          .enum(['RACK', 'SERVER'])
          .meta({ description: ' The type of hardware for this Outpost. ' })
          .exactOptional(),
      }),
    )
    .output(UpdateOutpostOutputSchema),
  getSitesSiteId: oc
    .route({
      method: 'GET',
      path: '/sites/{SiteId}',
      description: 'Gets information about the specified Outpost site.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
      }),
    )
    .output(GetSiteOutputSchema),
  deleteSitesSiteId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{SiteId}',
      description: 'Deletes the specified site.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
      }),
    )
    .output(DeleteSiteOutputSchema),
  patchSitesSiteId: oc
    .route({
      method: 'PATCH',
      path: '/sites/{SiteId}',
      description: 'Updates the specified site.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The name of the site.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(1001)
          .meta({ description: 'The description of the site.' })
          .exactOptional(),
        Notes: z
          .string()
          .regex(/^[\S \n]+$/)
          .min(1)
          .max(2000)
          .meta({ description: 'Notes about a site.' })
          .exactOptional(),
      }),
    )
    .output(UpdateSiteOutputSchema),
  getCatalogItemCatalogItemId: oc
    .route({
      method: 'GET',
      path: '/catalog/item/{CatalogItemId}',
      description: 'Gets information about the specified catalog item.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CatalogItemId: z
          .string()
          .regex(/OR-[A-Z0-9]{7}/)
          .min(1)
          .max(10),
      }),
    )
    .output(GetCatalogItemOutputSchema),
  getConnectionsConnectionId: oc
    .route({
      method: 'GET',
      path: '/connections/{ConnectionId}',
      description:
        '<note> <p> Amazon Web Services uses this action to install Outpost servers.</p> </note> <p> Gets information about the specified connection. </p> <p> Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/security-iam-awsmanpol.html"> Amazon Web Services managed policies for Amazon Web Services Outposts</a> and <a href="https://docs.aws.amazon.com/outposts/latest/userguide/logging-using-cloudtrail.html"> Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail</a> in the <i>Amazon Web Services Outposts User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ConnectionId: z
          .string()
          .regex(/^[a-zA-Z0-9+\/=]{1,1024}$/)
          .min(1)
          .max(1024),
      }),
    )
    .output(GetConnectionResponseSchema),
  getOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/orders/{OrderId}',
      description: 'Gets information about the specified order.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OrderId: z
          .string()
          .regex(/oo-[a-f0-9]{17}$/)
          .min(1)
          .max(20),
      }),
    )
    .output(GetOrderOutputSchema),
  getOutpostsOutpostIdInstanceTypes: oc
    .route({
      method: 'GET',
      path: '/outposts/{OutpostId}/instanceTypes',
      description: 'Gets the instance types for the specified Outpost.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
      }),
    )
    .output(GetOutpostInstanceTypesOutputSchema),
  getSitesSiteIdAddressAddressType: oc
    .route({
      method: 'GET',
      path: '/sites/{SiteId}/address#AddressType',
      description: ' Gets the site address of the specified site. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
        AddressType: z.enum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS']),
      }),
    )
    .output(GetSiteAddressOutputSchema),
  getOutpostsOutpostIdAssets: oc
    .route({
      method: 'GET',
      path: '/outposts/{OutpostId}/assets',
      description:
        '<p>Lists the hardware assets for the specified Outpost.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
        HostIdFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(HostIdSchema),
          )
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        StatusFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AssetStateSchema).min(1).max(2),
          )
          .exactOptional(),
      }),
    )
    .output(ListAssetsOutputSchema),
  getCatalogItems: oc
    .route({
      method: 'GET',
      path: '/catalog/items',
      description:
        '<p>Lists the items in the catalog.</p> <p>Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        ItemClassFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CatalogItemClassSchema),
          )
          .exactOptional(),
        SupportedStorageFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SupportedStorageEnumSchema),
          )
          .exactOptional(),
        EC2FamilyFilter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FamilySchema),
          )
          .exactOptional(),
      }),
    )
    .output(ListCatalogItemsOutputSchema),
  getListOrders: oc
    .route({
      method: 'GET',
      path: '/list-orders',
      description: 'Lists the Outpost orders for your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OutpostIdentifierFilter: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180)
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
      }),
    )
    .output(ListOrdersOutputSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description: 'Lists the tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/,
          )
          .max(1011),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description: 'Adds tags to the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/,
          )
          .max(1011),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to add to the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  postConnections: oc
    .route({
      method: 'POST',
      path: '/connections',
      description:
        '<note> <p> Amazon Web Services uses this action to install Outpost servers.</p> </note> <p> Starts the connection required for Outpost server installation. </p> <p> Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/security-iam-awsmanpol.html"> Amazon Web Services managed policies for Amazon Web Services Outposts</a> and <a href="https://docs.aws.amazon.com/outposts/latest/userguide/logging-using-cloudtrail.html"> Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail</a> in the <i>Amazon Web Services Outposts User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DeviceSerialNumber: z
          .string()
          .regex(/^(\w+)$/)
          .min(1)
          .max(100)
          .meta({ description: ' The serial number of the dongle. ' }),
        AssetId: z
          .string()
          .regex(/^(\w+)$/)
          .min(1)
          .max(100)
          .meta({ description: ' The ID of the Outpost server. ' }),
        ClientPublicKey: z
          .string()
          .regex(/^[a-zA-Z0-9\/+]{43}=$/)
          .length(44)
          .meta({ description: ' The public key of the client. ' }),
        NetworkInterfaceDeviceIndex: z
          .int()
          .min(0)
          .max(1)
          .meta({
            description: ' The device index of the network interface on the Outpost server. ',
          }),
      }),
    )
    .output(StartConnectionResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Removes tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/,
          )
          .max(1011),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putSitesSiteIdAddress: oc
    .route({
      method: 'PUT',
      path: '/sites/{SiteId}/address',
      description:
        "<p>Updates the address of the specified site.</p> <p>You can't update a site address if there is an order in progress. You must wait for the order to complete or cancel the order.</p> <p>You can update the operating address before you place an order at the site, or after all Outposts that belong to the site have been deactivated.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
        AddressType: z
          .enum(['SHIPPING_ADDRESS', 'OPERATING_ADDRESS'])
          .meta({ description: ' The type of the address. ' }),
        Address: z
          .object({
            ContactName: z
              .intersection(
                ContactNameSchema,
                z.any().meta({ description: 'The name of the contact.' }),
              )
              .exactOptional(),
            ContactPhoneNumber: z
              .intersection(
                ContactPhoneNumberSchema,
                z.any().meta({ description: 'The phone number of the contact.' }),
              )
              .exactOptional(),
            AddressLine1: z
              .intersection(
                AddressLine1Schema,
                z.any().meta({ description: 'The first line of the address.' }),
              )
              .exactOptional(),
            AddressLine2: z
              .intersection(
                AddressLine2Schema,
                z.any().meta({ description: 'The second line of the address.' }),
              )
              .exactOptional(),
            AddressLine3: z
              .intersection(
                AddressLine3Schema,
                z.any().meta({ description: 'The third line of the address.' }),
              )
              .exactOptional(),
            City: z
              .intersection(CitySchema, z.any().meta({ description: 'The city for the address.' }))
              .exactOptional(),
            StateOrRegion: z
              .intersection(
                StateOrRegionSchema,
                z.any().meta({ description: 'The state for the address.' }),
              )
              .exactOptional(),
            DistrictOrCounty: z
              .intersection(
                DistrictOrCountySchema,
                z.any().meta({ description: 'The district or county for the address.' }),
              )
              .exactOptional(),
            PostalCode: z
              .intersection(
                PostalCodeSchema,
                z.any().meta({ description: 'The postal code for the address.' }),
              )
              .exactOptional(),
            CountryCode: z
              .intersection(
                CountryCodeSchema,
                z
                  .any()
                  .meta({ description: 'The ISO-3166 two-letter country code for the address.' }),
              )
              .exactOptional(),
            Municipality: z
              .intersection(
                MunicipalitySchema,
                z.any().meta({ description: 'The municipality for the address.' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' Information about an address. ' }),
      }),
    )
    .output(UpdateSiteAddressOutputSchema),
  patchSitesSiteIdRackPhysicalProperties: oc
    .route({
      method: 'PATCH',
      path: '/sites/{SiteId}/rackPhysicalProperties',
      description:
        '<p>Update the physical and logistical details for a rack at a site. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. </p> <p>To update a rack at a site with an order of <code>IN_PROGRESS</code>, you must wait for the order to complete or cancel the order.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
        PowerDrawKva: z
          .enum(['POWER_5_KVA', 'POWER_10_KVA', 'POWER_15_KVA', 'POWER_30_KVA'])
          .meta({
            description:
              'The power draw, in kVA, available at the hardware placement position for the rack.',
          })
          .exactOptional(),
        PowerPhase: z
          .enum(['SINGLE_PHASE', 'THREE_PHASE'])
          .meta({
            description:
              '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
          })
          .exactOptional(),
        PowerConnector: z
          .enum(['L6_30P', 'IEC309', 'AH530P7W', 'AH532P6W'])
          .meta({
            description:
              '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
          })
          .exactOptional(),
        PowerFeedDrop: z
          .enum(['ABOVE_RACK', 'BELOW_RACK'])
          .meta({ description: 'Indicates whether the power feed comes above or below the rack. ' })
          .exactOptional(),
        UplinkGbps: z
          .enum(['UPLINK_1G', 'UPLINK_10G', 'UPLINK_40G', 'UPLINK_100G'])
          .meta({
            description:
              'The uplink speed the rack should support for the connection to the Region. ',
          })
          .exactOptional(),
        UplinkCount: z
          .enum([
            'UPLINK_COUNT_1',
            'UPLINK_COUNT_2',
            'UPLINK_COUNT_3',
            'UPLINK_COUNT_4',
            'UPLINK_COUNT_5',
            'UPLINK_COUNT_6',
            'UPLINK_COUNT_7',
            'UPLINK_COUNT_8',
            'UPLINK_COUNT_12',
            'UPLINK_COUNT_16',
          ])
          .meta({
            description:
              '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
          })
          .exactOptional(),
        FiberOpticCableType: z
          .enum(['SINGLE_MODE', 'MULTI_MODE'])
          .meta({
            description:
              'The type of fiber that you will use to attach the Outpost to your network. ',
          })
          .exactOptional(),
        OpticalStandard: z
          .enum([
            'OPTIC_10GBASE_SR',
            'OPTIC_10GBASE_IR',
            'OPTIC_10GBASE_LR',
            'OPTIC_40GBASE_SR',
            'OPTIC_40GBASE_ESR',
            'OPTIC_40GBASE_IR4_LR4L',
            'OPTIC_40GBASE_LR4',
            'OPTIC_100GBASE_SR4',
            'OPTIC_100GBASE_CWDM4',
            'OPTIC_100GBASE_LR4',
            'OPTIC_100G_PSM4_MSA',
            'OPTIC_1000BASE_LX',
            'OPTIC_1000BASE_SX',
          ])
          .meta({
            description:
              '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
          })
          .exactOptional(),
        MaximumSupportedWeightLbs: z
          .enum(['NO_LIMIT', 'MAX_1400_LBS', 'MAX_1600_LBS', 'MAX_1800_LBS', 'MAX_2000_LBS'])
          .meta({
            description:
              'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSiteRackPhysicalPropertiesOutputSchema),
}
