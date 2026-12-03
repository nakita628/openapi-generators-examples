import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdvertisedIdSchema,
  BeaconAttachmentSchema,
  BeaconSchema,
  DeleteAttachmentsResponseSchema,
  EmptySchema,
  EphemeralIdRegistrationParamsSchema,
  EphemeralIdRegistrationSchema,
  GetInfoForObservedBeaconsResponseSchema,
  IndoorLevelSchema,
  LatLngSchema,
  ListBeaconAttachmentsResponseSchema,
  ListBeaconsResponseSchema,
  ListDiagnosticsResponseSchema,
  ListNamespacesResponseSchema,
  NamespaceSchema,
  ObservationSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  postV1beta1BeaconinfoGetforobserved: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          namespacedTypes: v.pipe(
            v.array(v.string()),
            v.description(
              'Specifies what kind of attachments to include in the response. When given, the response will include only attachments of the given types. When empty, no attachments will be returned. Must be in the format namespace/type. Accepts `*` to specify all types in all namespaces owned by the client. Optional.',
            ),
          ),
          observations: v.pipe(
            v.array(ObservationSchema),
            v.description(
              'The beacons that the client has encountered. At least one must be given.',
            ),
          ),
        }),
      ),
    )
    .output(GetInfoForObservedBeaconsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Beacons: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          projectId: v.string(),
          q: v.string(),
        }),
      ),
    )
    .output(ListBeaconsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1BeaconsRegister: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          projectId: v.string(),
          advertisedId: v.pipe(
            AdvertisedIdSchema,
            v.description(
              'The identifier of a beacon as advertised by it. This field must be populated when registering. It may be empty when updating a beacon record because it is ignored in updates. When registering a beacon that broadcasts Eddystone-EID, this field should contain a "stable" Eddystone-UID that identifies the beacon and links it to its attachments. The stable Eddystone-UID is only used for administering the beacon.',
            ),
          ),
          beaconName: v.pipe(
            v.string(),
            v.description(
              'Resource name of this beacon. A beacon name has the format "beacons/N!beaconId" where the beaconId is the base16 ID broadcast by the beacon and N is a code for the beacon\'s type. Possible values are `3` for Eddystone, `1` for iBeacon, or `5` for AltBeacon. This field must be left empty when registering. After reading a beacon, clients can use the name for future operations.',
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'Free text used to identify and describe the beacon. Maximum length 140 characters. Optional.',
            ),
          ),
          ephemeralIdRegistration: v.pipe(
            EphemeralIdRegistrationSchema,
            v.description(
              'Write-only registration parameters for beacons using Eddystone-EID (remotely resolved ephemeral ID) format. This information will not be populated in API responses. When submitting this data, the `advertised_id` field must contain an ID of type Eddystone-UID. Any other ID type will result in an error.',
            ),
          ),
          expectedStability: v.pipe(
            v.picklist(['STABILITY_UNSPECIFIED', 'STABLE', 'PORTABLE', 'MOBILE', 'ROVING']),
            v.description(
              'Expected location stability. This is set when the beacon is registered or updated, not automatically detected in any way. Optional.',
            ),
          ),
          indoorLevel: v.pipe(
            IndoorLevelSchema,
            v.description(
              'The indoor level information for this beacon, if known. As returned by the Google Maps API. Optional.',
            ),
          ),
          latLng: v.pipe(
            LatLngSchema,
            v.description(
              'The location of the beacon, expressed as a latitude and longitude pair. This location is given when the beacon is registered or updated. It does not necessarily indicate the actual current location of the beacon. Optional.',
            ),
          ),
          placeId: v.pipe(
            v.string(),
            v.description(
              'The [Google Places API](/places/place-id) Place ID of the place where the beacon is deployed. This is given when the beacon is registered or updated, not automatically detected in any way. Optional.',
            ),
          ),
          properties: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Properties of the beacon device, for example battery type or firmware version. Optional.',
            ),
          ),
          provisioningKey: v.pipe(
            v.string(),
            v.description(
              "Some beacons may require a user to provide an authorization key before changing any of its configuration (e.g. broadcast frames, transmit power). This field provides a place to store and control access to that key. This field is populated in responses to `GET /v1beta1/beacons/3!beaconId` from users with write access to the given beacon. That is to say: If the user is authorized to write the beacon's confidential data in the service, the service considers them authorized to configure the beacon. Note that this key grants nothing on the service, only on the beacon itself.",
            ),
          ),
          status: v.pipe(
            v.picklist(['STATUS_UNSPECIFIED', 'ACTIVE', 'DECOMMISSIONED', 'INACTIVE']),
            v.description('Current status of the beacon. Required.'),
          ),
        }),
      ),
    )
    .output(BeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Eidparams: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(EphemeralIdRegistrationParamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Namespaces: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          projectId: v.string(),
        }),
      ),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1AttachmentName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        attachmentName: v.string(),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1BeaconName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        projectId: v.optional(v.string()),
      }),
    )
    .output(BeaconSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1BeaconName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        projectId: v.optional(v.string()),
        advertisedId: v.optional(
          v.pipe(
            AdvertisedIdSchema,
            v.description(
              'The identifier of a beacon as advertised by it. This field must be populated when registering. It may be empty when updating a beacon record because it is ignored in updates. When registering a beacon that broadcasts Eddystone-EID, this field should contain a "stable" Eddystone-UID that identifies the beacon and links it to its attachments. The stable Eddystone-UID is only used for administering the beacon.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free text used to identify and describe the beacon. Maximum length 140 characters. Optional.',
            ),
          ),
        ),
        ephemeralIdRegistration: v.optional(
          v.pipe(
            EphemeralIdRegistrationSchema,
            v.description(
              'Write-only registration parameters for beacons using Eddystone-EID (remotely resolved ephemeral ID) format. This information will not be populated in API responses. When submitting this data, the `advertised_id` field must contain an ID of type Eddystone-UID. Any other ID type will result in an error.',
            ),
          ),
        ),
        expectedStability: v.optional(
          v.pipe(
            v.picklist(['STABILITY_UNSPECIFIED', 'STABLE', 'PORTABLE', 'MOBILE', 'ROVING']),
            v.description(
              'Expected location stability. This is set when the beacon is registered or updated, not automatically detected in any way. Optional.',
            ),
          ),
        ),
        indoorLevel: v.optional(
          v.pipe(
            IndoorLevelSchema,
            v.description(
              'The indoor level information for this beacon, if known. As returned by the Google Maps API. Optional.',
            ),
          ),
        ),
        latLng: v.optional(
          v.pipe(
            LatLngSchema,
            v.description(
              'The location of the beacon, expressed as a latitude and longitude pair. This location is given when the beacon is registered or updated. It does not necessarily indicate the actual current location of the beacon. Optional.',
            ),
          ),
        ),
        placeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [Google Places API](/places/place-id) Place ID of the place where the beacon is deployed. This is given when the beacon is registered or updated, not automatically detected in any way. Optional.',
            ),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Properties of the beacon device, for example battery type or firmware version. Optional.',
            ),
          ),
        ),
        provisioningKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Some beacons may require a user to provide an authorization key before changing any of its configuration (e.g. broadcast frames, transmit power). This field provides a place to store and control access to that key. This field is populated in responses to `GET /v1beta1/beacons/3!beaconId` from users with write access to the given beacon. That is to say: If the user is authorized to write the beacon's confidential data in the service, the service considers them authorized to configure the beacon. Note that this key grants nothing on the service, only on the beacon itself.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['STATUS_UNSPECIFIED', 'ACTIVE', 'DECOMMISSIONED', 'INACTIVE']),
            v.description('Current status of the beacon. Required.'),
          ),
        ),
      }),
    )
    .output(BeaconSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1BeaconName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1BeaconNameAttachments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        namespacedType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(ListBeaconAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1BeaconNameAttachments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        projectId: v.optional(v.string()),
        attachmentName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of this attachment. Attachment names have the format: beacons/ beacon_id/attachments/attachment_id. Leave this empty on creation.',
            ),
          ),
        ),
        creationTimeMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The UTC time when this attachment was created, in milliseconds since the UNIX epoch.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque data container for client-provided data. Must be [base64](http://tools.ietf.org/html/rfc4648#section-4) encoded in HTTP requests, and will be so encoded (with padding) in responses. Required.',
            ),
          ),
        ),
        maxDistanceMeters: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The distance away from the beacon at which this attachment should be delivered to a mobile app. Setting this to a value greater than zero indicates that the app should behave as if the beacon is "seen" when the mobile device is less than this distance away from the beacon. Different attachments on the same beacon can have different max distances. Note that even though this value is expressed with fractional meter precision, real-world behavior is likley to be much less precise than one meter, due to the nature of current Bluetooth radio technology. Optional. When not set or zero, the attachment should be delivered at the beacon\'s outer limit of detection. Negative values are invalid and return an error.',
            ),
          ),
        ),
        namespacedType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies what kind of attachment this is. Tells a client how to interpret the `data` field. Format is namespace/type. Namespace provides type separation between clients. Type describes the type of `data`, for use by the client when parsing the `data` field. Required.',
            ),
          ),
        ),
      }),
    )
    .output(BeaconAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1BeaconNameAttachmentsBatchDelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        namespacedType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(DeleteAttachmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1BeaconNameDiagnostics: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        alertFilter: v.optional(
          v.picklist(['ALERT_UNSPECIFIED', 'WRONG_LOCATION', 'LOW_BATTERY', 'LOW_ACTIVITY']),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(ListDiagnosticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1BeaconNameActivate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1BeaconNameDeactivate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1BeaconNameDecommission: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        beaconName: v.string(),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1NamespaceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        namespaceName: v.string(),
        projectId: v.optional(v.string()),
        servingVisibility: v.optional(
          v.pipe(
            v.picklist(['VISIBILITY_UNSPECIFIED', 'UNLISTED', 'PUBLIC']),
            v.description(
              'Specifies what clients may receive attachments under this namespace via `beaconinfo.getforobserved`.',
            ),
          ),
        ),
      }),
    )
    .output(NamespaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
