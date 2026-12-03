import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        OrderId: type('string')
          .and(/oo-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      type({
        OutpostIdentifier: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters'))
          .describe(' The ID or the Amazon Resource Name (ARN) of the Outpost. '),
        LineItems: type(type(LineItemRequestSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('The line items that make up the order.'),
        PaymentOption: type("'ALL_UPFRONT' | 'NO_UPFRONT' | 'PARTIAL_UPFRONT'").describe(
          'The payment option.',
        ),
        'PaymentTerm?': type("'THREE_YEARS' | 'ONE_YEAR'").describe('The payment terms.'),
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
      type({
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('The maximum page size.'),
        'LifeCycleStatusFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LifeCycleStatusSchema).array()).and(type('1 <= unknown[] <= 5')),
        ),
        'AvailabilityZoneFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AvailabilityZoneSchema).array()).and(type('1 <= unknown[] <= 5')),
        ),
        'AvailabilityZoneIdFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AvailabilityZoneIdSchema).array()).and(type('1 <= unknown[] <= 5')),
        ),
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
      type({
        Name: type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the Outpost.'),
        'Description?': type('string')
          .and(/^[\S ]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the Outpost.'),
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
        'AvailabilityZone?': type('string')
          .and(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The Availability Zone.'),
        'AvailabilityZoneId?': type('string')
          .and(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the Availability Zone.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe('The tags to apply to the Outpost.'),
        'SupportedHardwareType?': type("'RACK' | 'SERVER'").describe(
          ' The type of hardware for this Outpost. ',
        ),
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
      type({
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('The maximum page size.'),
        'OperatingAddressCountryCodeFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CountryCodeSchema).array(),
        ),
        'OperatingAddressStateOrRegionFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StateOrRegionSchema).array(),
        ),
        'OperatingAddressCityFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CitySchema).array(),
        ),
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
      type({
        Name: type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The name of the site.'),
        'Description?': type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1001 || ctx.mustBe('at most 1001 characters'))
          .describe('The description of the site.'),
        'Notes?': type('string')
          .and(/^[\S \n]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe(
            'Additional information that you provide about site access requirements, electrician scheduling, personal protective equipment, or regulation of equipment materials that could affect your installation process. ',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(' The tags to apply to a site. '),
        'OperatingAddress?': type({
          'ContactName?': type(ContactNameSchema).and(
            type('unknown').describe('The name of the contact.'),
          ),
          'ContactPhoneNumber?': type(ContactPhoneNumberSchema).and(
            type('unknown').describe('The phone number of the contact.'),
          ),
          'AddressLine1?': type(AddressLine1Schema).and(
            type('unknown').describe('The first line of the address.'),
          ),
          'AddressLine2?': type(AddressLine2Schema).and(
            type('unknown').describe('The second line of the address.'),
          ),
          'AddressLine3?': type(AddressLine3Schema).and(
            type('unknown').describe('The third line of the address.'),
          ),
          'City?': type(CitySchema).and(type('unknown').describe('The city for the address.')),
          'StateOrRegion?': type(StateOrRegionSchema).and(
            type('unknown').describe('The state for the address.'),
          ),
          'DistrictOrCounty?': type(DistrictOrCountySchema).and(
            type('unknown').describe('The district or county for the address.'),
          ),
          'PostalCode?': type(PostalCodeSchema).and(
            type('unknown').describe('The postal code for the address.'),
          ),
          'CountryCode?': type(CountryCodeSchema).and(
            type('unknown').describe('The ISO-3166 two-letter country code for the address.'),
          ),
          'Municipality?': type(MunicipalitySchema).and(
            type('unknown').describe('The municipality for the address.'),
          ),
        }).describe(' Information about an address. '),
        'ShippingAddress?': type({
          'ContactName?': type(ContactNameSchema).and(
            type('unknown').describe('The name of the contact.'),
          ),
          'ContactPhoneNumber?': type(ContactPhoneNumberSchema).and(
            type('unknown').describe('The phone number of the contact.'),
          ),
          'AddressLine1?': type(AddressLine1Schema).and(
            type('unknown').describe('The first line of the address.'),
          ),
          'AddressLine2?': type(AddressLine2Schema).and(
            type('unknown').describe('The second line of the address.'),
          ),
          'AddressLine3?': type(AddressLine3Schema).and(
            type('unknown').describe('The third line of the address.'),
          ),
          'City?': type(CitySchema).and(type('unknown').describe('The city for the address.')),
          'StateOrRegion?': type(StateOrRegionSchema).and(
            type('unknown').describe('The state for the address.'),
          ),
          'DistrictOrCounty?': type(DistrictOrCountySchema).and(
            type('unknown').describe('The district or county for the address.'),
          ),
          'PostalCode?': type(PostalCodeSchema).and(
            type('unknown').describe('The postal code for the address.'),
          ),
          'CountryCode?': type(CountryCodeSchema).and(
            type('unknown').describe('The ISO-3166 two-letter country code for the address.'),
          ),
          'Municipality?': type(MunicipalitySchema).and(
            type('unknown').describe('The municipality for the address.'),
          ),
        }).describe(' Information about an address. '),
        'RackPhysicalProperties?': type({
          'PowerDrawKva?': type(PowerDrawKvaSchema).and(
            type('unknown').describe(
              'The power draw available at the hardware placement position for the rack. ',
            ),
          ),
          'PowerPhase?': type(PowerPhaseSchema).and(
            type('unknown').describe('The power option that you can provide for hardware.'),
          ),
          'PowerConnector?': type(PowerConnectorSchema).and(
            type('unknown').describe('The power connector for the hardware. '),
          ),
          'PowerFeedDrop?': type(PowerFeedDropSchema).and(
            type('unknown').describe('The position of the power feed.'),
          ),
          'UplinkGbps?': type(UplinkGbpsSchema).and(
            type('unknown').describe(
              'The uplink speed the rack supports for the connection to the Region. ',
            ),
          ),
          'UplinkCount?': type(UplinkCountSchema).and(
            type('unknown').describe('The number of uplinks each Outpost network device.'),
          ),
          'FiberOpticCableType?': type(FiberOpticCableTypeSchema).and(
            type('unknown').describe(
              'The type of fiber used to attach the Outpost to the network. ',
            ),
          ),
          'OpticalStandard?': type(OpticalStandardSchema).and(
            type('unknown').describe(
              'The type of optical standard used to attach the Outpost to the network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. ',
            ),
          ),
          'MaximumSupportedWeightLbs?': type(MaximumSupportedWeightLbsSchema).and(
            type('unknown').describe(
              'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000 lbs (907 kg). ',
            ),
          ),
        }).describe(
          ' Information about the physical and logistical details for racks at sites. For more information about hardware requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#checklist">Network readiness checklist</a> in the Amazon Web Services Outposts User Guide. ',
        ),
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
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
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
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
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
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'Name?': type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the Outpost.'),
        'Description?': type('string')
          .and(/^[\S ]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The description of the Outpost.'),
        'SupportedHardwareType?': type("'RACK' | 'SERVER'").describe(
          ' The type of hardware for this Outpost. ',
        ),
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
      type({
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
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
      type({
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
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
      type({
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
        'Name?': type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('The name of the site.'),
        'Description?': type('string')
          .and(/^[\S ]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1001 || ctx.mustBe('at most 1001 characters'))
          .describe('The description of the site.'),
        'Notes?': type('string')
          .and(/^[\S \n]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('Notes about a site.'),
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
      type({
        CatalogItemId: type('string')
          .and(/OR-[A-Z0-9]{7}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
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
      type({
        ConnectionId: type('string')
          .and(/^[a-zA-Z0-9+\/=]{1,1024}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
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
      type({
        OrderId: type('string')
          .and(/oo-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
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
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('The maximum page size.'),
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
      type({
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
        AddressType: type("'SHIPPING_ADDRESS' | 'OPERATING_ADDRESS'"),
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
      type({
        OutpostId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'HostIdFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(HostIdSchema).array(),
        ),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('The maximum page size.'),
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'StatusFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AssetStateSchema).array()).and(type('1 <= unknown[] <= 2')),
        ),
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
      type({
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('The maximum page size.'),
        'ItemClassFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CatalogItemClassSchema).array(),
        ),
        'SupportedStorageFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SupportedStorageEnumSchema).array(),
        ),
        'EC2FamilyFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(FamilySchema).array(),
        ),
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
      type({
        'OutpostIdentifierFilter?': type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 180 || ctx.mustBe('at most 180 characters')),
        'NextToken?': type('string')
          .and(/^(\d+)##(\S+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The pagination token.'),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000')
          .describe('The maximum page size.'),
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
      type({
        ResourceArn: type('string')
          .and(
            /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/,
          )
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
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
      type({
        ResourceArn: type('string')
          .and(
            /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/,
          )
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        Tags: type({ '[string]': TagValueSchema }).describe('The tags to add to the resource.'),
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
      type({
        DeviceSerialNumber: type('string')
          .and(/^(\w+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The serial number of the dongle. '),
        AssetId: type('string')
          .and(/^(\w+)$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The ID of the Outpost server. '),
        ClientPublicKey: type('string')
          .and(/^[a-zA-Z0-9\/+]{43}=$/)
          .narrow((data, ctx) => [...data].length === 44 || ctx.mustBe('exactly 44 characters'))
          .describe(' The public key of the client. '),
        NetworkInterfaceDeviceIndex: type('number.integer >= 0 & number.integer <= 1').describe(
          ' The device index of the network interface on the Outpost server. ',
        ),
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
      type({
        ResourceArn: type('string')
          .and(
            /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:([a-z\d-]+)\/)[a-z]{2,8}-[a-f0-9]{17}$/,
          )
          .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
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
      type({
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
        AddressType: type("'SHIPPING_ADDRESS' | 'OPERATING_ADDRESS'").describe(
          ' The type of the address. ',
        ),
        Address: type({
          'ContactName?': type(ContactNameSchema).and(
            type('unknown').describe('The name of the contact.'),
          ),
          'ContactPhoneNumber?': type(ContactPhoneNumberSchema).and(
            type('unknown').describe('The phone number of the contact.'),
          ),
          'AddressLine1?': type(AddressLine1Schema).and(
            type('unknown').describe('The first line of the address.'),
          ),
          'AddressLine2?': type(AddressLine2Schema).and(
            type('unknown').describe('The second line of the address.'),
          ),
          'AddressLine3?': type(AddressLine3Schema).and(
            type('unknown').describe('The third line of the address.'),
          ),
          'City?': type(CitySchema).and(type('unknown').describe('The city for the address.')),
          'StateOrRegion?': type(StateOrRegionSchema).and(
            type('unknown').describe('The state for the address.'),
          ),
          'DistrictOrCounty?': type(DistrictOrCountySchema).and(
            type('unknown').describe('The district or county for the address.'),
          ),
          'PostalCode?': type(PostalCodeSchema).and(
            type('unknown').describe('The postal code for the address.'),
          ),
          'CountryCode?': type(CountryCodeSchema).and(
            type('unknown').describe('The ISO-3166 two-letter country code for the address.'),
          ),
          'Municipality?': type(MunicipalitySchema).and(
            type('unknown').describe('The municipality for the address.'),
          ),
        }).describe(' Information about an address. '),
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
      type({
        SiteId: type('string')
          .and(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of the site.'),
        'PowerDrawKva?': type(
          "'POWER_5_KVA' | 'POWER_10_KVA' | 'POWER_15_KVA' | 'POWER_30_KVA'",
        ).describe(
          'The power draw, in kVA, available at the hardware placement position for the rack.',
        ),
        'PowerPhase?': type("'SINGLE_PHASE' | 'THREE_PHASE'").describe(
          '<p>The power option that you can provide for hardware. </p> <ul> <li> <p>Single-phase AC feed: 200 V to 277 V, 50 Hz or 60 Hz</p> </li> <li> <p>Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz</p> </li> </ul>',
        ),
        'PowerConnector?': type("'L6_30P' | 'IEC309' | 'AH530P7W' | 'AH532P6W'").describe(
          '<p>The power connector that Amazon Web Services should plan to provide for connections to the hardware. Note the correlation between <code>PowerPhase</code> and <code>PowerConnector</code>. </p> <ul> <li> <p>Single-phase AC feed</p> <ul> <li> <p> <b>L6-30P</b> – (common in US); 30A; single phase</p> </li> <li> <p> <b>IEC309 (blue)</b> – P+N+E, 6hr; 32 A; single phase</p> </li> </ul> </li> <li> <p>Three-phase AC feed</p> <ul> <li> <p> <b>AH530P7W (red)</b> – 3P+N+E, 7hr; 30A; three phase</p> </li> <li> <p> <b>AH532P6W (red)</b> – 3P+N+E, 6hr; 32A; three phase</p> </li> </ul> </li> </ul>',
        ),
        'PowerFeedDrop?': type("'ABOVE_RACK' | 'BELOW_RACK'").describe(
          'Indicates whether the power feed comes above or below the rack. ',
        ),
        'UplinkGbps?': type("'UPLINK_1G' | 'UPLINK_10G' | 'UPLINK_40G' | 'UPLINK_100G'").describe(
          'The uplink speed the rack should support for the connection to the Region. ',
        ),
        'UplinkCount?': type(
          "'UPLINK_COUNT_1' | 'UPLINK_COUNT_2' | 'UPLINK_COUNT_3' | 'UPLINK_COUNT_4' | 'UPLINK_COUNT_5' | 'UPLINK_COUNT_6' | 'UPLINK_COUNT_7' | 'UPLINK_COUNT_8' | 'UPLINK_COUNT_12' | 'UPLINK_COUNT_16'",
        ).describe(
          '<p>Racks come with two Outpost network devices. Depending on the supported uplink speed at the site, the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks for each Outpost network device that you intend to use to connect the rack to your network. Note the correlation between <code>UplinkGbps</code> and <code>UplinkCount</code>. </p> <ul> <li> <p>1Gbps - Uplinks available: 1, 2, 4, 6, 8</p> </li> <li> <p>10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16</p> </li> <li> <p>40 and 100 Gbps- Uplinks available: 1, 2, 4</p> </li> </ul>',
        ),
        'FiberOpticCableType?': type("'SINGLE_MODE' | 'MULTI_MODE'").describe(
          'The type of fiber that you will use to attach the Outpost to your network. ',
        ),
        'OpticalStandard?': type(
          "'OPTIC_10GBASE_SR' | 'OPTIC_10GBASE_IR' | 'OPTIC_10GBASE_LR' | 'OPTIC_40GBASE_SR' | 'OPTIC_40GBASE_ESR' | 'OPTIC_40GBASE_IR4_LR4L' | 'OPTIC_40GBASE_LR4' | 'OPTIC_100GBASE_SR4' | 'OPTIC_100GBASE_CWDM4' | 'OPTIC_100GBASE_LR4' | 'OPTIC_100G_PSM4_MSA' | 'OPTIC_1000BASE_LX' | 'OPTIC_1000BASE_SX'",
        ).describe(
          '<p>The type of optical standard that you will use to attach the Outpost to your network. This field is dependent on uplink speed, fiber type, and distance to the upstream device. For more information about networking requirements for racks, see <a href="https://docs.aws.amazon.com/outposts/latest/userguide/outposts-requirements.html#facility-networking">Network</a> in the Amazon Web Services Outposts User Guide. </p> <ul> <li> <p> <code>OPTIC_10GBASE_SR</code>: 10GBASE-SR</p> </li> <li> <p> <code>OPTIC_10GBASE_IR</code>: 10GBASE-IR</p> </li> <li> <p> <code>OPTIC_10GBASE_LR</code>: 10GBASE-LR</p> </li> <li> <p> <code>OPTIC_40GBASE_SR</code>: 40GBASE-SR</p> </li> <li> <p> <code>OPTIC_40GBASE_ESR</code>: 40GBASE-ESR</p> </li> <li> <p> <code>OPTIC_40GBASE_IR4_LR4L</code>: 40GBASE-IR (LR4L)</p> </li> <li> <p> <code>OPTIC_40GBASE_LR4</code>: 40GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100GBASE_SR4</code>: 100GBASE-SR4</p> </li> <li> <p> <code>OPTIC_100GBASE_CWDM4</code>: 100GBASE-CWDM4</p> </li> <li> <p> <code>OPTIC_100GBASE_LR4</code>: 100GBASE-LR4</p> </li> <li> <p> <code>OPTIC_100G_PSM4_MSA</code>: 100G PSM4 MSA</p> </li> <li> <p> <code>OPTIC_1000BASE_LX</code>: 1000Base-LX</p> </li> <li> <p> <code>OPTIC_1000BASE_SX</code> : 1000Base-SX</p> </li> </ul>',
        ),
        'MaximumSupportedWeightLbs?': type(
          "'NO_LIMIT' | 'MAX_1400_LBS' | 'MAX_1600_LBS' | 'MAX_1800_LBS' | 'MAX_2000_LBS'",
        ).describe(
          'The maximum rack weight that this site can support. <code>NO_LIMIT</code> is over 2000lbs. ',
        ),
      }),
    )
    .output(UpdateSiteRackPhysicalPropertiesOutputSchema),
}
