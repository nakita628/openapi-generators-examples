import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1beta1BeaconinfoGetforobserved: oc
    .route({
      method: 'POST',
      path: '/v1beta1/beaconinfo:getforobserved',
      tags: ['beaconinfo'],
      description:
        'Given one or more beacon observations, returns any beacon information and attachments accessible to your application. Authorize by using the [API key](https://developers.google.com/beacons/proximity/get-started#request_a_browser_api_key) for the application.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        namespacedTypes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Specifies what kind of attachments to include in the response. When given, the response will include only attachments of the given types. When empty, no attachments will be returned. Must be in the format namespace/type. Accepts `*` to specify all types in all namespaces owned by the client. Optional.',
            ),
          ),
        ),
        observations: v.optional(
          v.pipe(
            v.array(ObservationSchema),
            v.description(
              'The beacons that the client has encountered. At least one must be given.',
            ),
          ),
        ),
      }),
    )
    .output(GetInfoForObservedBeaconsResponseSchema),
  getV1beta1Beacons: oc
    .route({
      method: 'GET',
      path: '/v1beta1/beacons',
      tags: ['beacons'],
      description:
        'Searches the beacon registry for beacons that match the given search criteria. Only those beacons that the client has permission to list will be returned. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        projectId: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(ListBeaconsResponseSchema),
  postV1beta1BeaconsRegister: oc
    .route({
      method: 'POST',
      path: '/v1beta1/beacons:register',
      tags: ['beacons'],
      description:
        'Registers a previously unregistered beacon given its `advertisedId`. These IDs are unique within the system. An ID can be registered only once. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
        advertisedId: v.optional(AdvertisedIdSchema),
        beaconName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of this beacon. A beacon name has the format "beacons/N!beaconId" where the beaconId is the base16 ID broadcast by the beacon and N is a code for the beacon\'s type. Possible values are `3` for Eddystone, `1` for iBeacon, or `5` for AltBeacon. This field must be left empty when registering. After reading a beacon, clients can use the name for future operations.',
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
        ephemeralIdRegistration: v.optional(EphemeralIdRegistrationSchema),
        expectedStability: v.optional(
          v.pipe(
            v.picklist(['STABILITY_UNSPECIFIED', 'STABLE', 'PORTABLE', 'MOBILE', 'ROVING']),
            v.description(
              'Expected location stability. This is set when the beacon is registered or updated, not automatically detected in any way. Optional.',
            ),
          ),
        ),
        indoorLevel: v.optional(IndoorLevelSchema),
        latLng: v.optional(LatLngSchema),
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
    .output(BeaconSchema),
  getV1beta1Eidparams: oc
    .route({
      method: 'GET',
      path: '/v1beta1/eidparams',
      tags: ['v1beta1'],
      description:
        "Gets the Proximity Beacon API's current public key and associated parameters used to initiate the Diffie-Hellman key exchange required to register a beacon that broadcasts the Eddystone-EID format. This key changes periodically; clients may cache it and re-use the same public key to provision and register multiple beacons. However, clients should be prepared to refresh this key when they encounter an error registering an Eddystone-EID beacon.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EphemeralIdRegistrationParamsSchema),
  getV1beta1Namespaces: oc
    .route({
      method: 'GET',
      path: '/v1beta1/namespaces',
      tags: ['namespaces'],
      description:
        'Lists all attachment namespaces owned by your Google Developers Console project. Attachment data associated with a beacon must include a namespaced type, and the namespace must be owned by your project. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(ListNamespacesResponseSchema),
  deleteV1beta1AttachmentName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{attachmentName}',
      tags: ['beacons'],
      description:
        'Deletes the specified attachment for the given beacon. Each attachment has a unique attachment name (`attachmentName`) which is returned when you fetch the attachment data via this API. You specify this with the delete request to control which attachment is removed. This operation cannot be undone. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        attachmentName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getV1beta1BeaconName: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{beaconName}',
      tags: ['beacons'],
      description:
        "Returns detailed information about the specified beacon. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project. Requests may supply an Eddystone-EID beacon name in the form: `beacons/4!beaconId` where the `beaconId` is the base16 ephemeral ID broadcast by the beacon. The returned `Beacon` object will contain the beacon's stable Eddystone-UID. Clients not authorized to resolve the beacon's ephemeral Eddystone-EID broadcast will receive an error.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(BeaconSchema),
  putV1beta1BeaconName: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/{beaconName}',
      tags: ['beacons'],
      description:
        'Updates the information about the specified beacon. **Any field that you do not populate in the submitted beacon will be permanently erased**, so you should follow the "read, modify, write" pattern to avoid inadvertently destroying data. Changes to the beacon status via this method will be silently ignored. To update beacon status, use the separate methods on this API for activation, deactivation, and decommissioning. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
        advertisedId: v.optional(AdvertisedIdSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Free text used to identify and describe the beacon. Maximum length 140 characters. Optional.',
            ),
          ),
        ),
        ephemeralIdRegistration: v.optional(EphemeralIdRegistrationSchema),
        expectedStability: v.optional(
          v.pipe(
            v.picklist(['STABILITY_UNSPECIFIED', 'STABLE', 'PORTABLE', 'MOBILE', 'ROVING']),
            v.description(
              'Expected location stability. This is set when the beacon is registered or updated, not automatically detected in any way. Optional.',
            ),
          ),
        ),
        indoorLevel: v.optional(IndoorLevelSchema),
        latLng: v.optional(LatLngSchema),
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
    .output(BeaconSchema),
  deleteV1beta1BeaconName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{beaconName}',
      tags: ['beacons'],
      description:
        'Deletes the specified beacon including all diagnostics data for the beacon as well as any attachments on the beacon (including those belonging to other projects). This operation cannot be undone. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  getV1beta1BeaconNameAttachments: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{beaconName}/attachments',
      tags: ['beacons'],
      description:
        'Returns the attachments for the specified beacon that match the specified namespaced-type pattern. To control which namespaced types are returned, you add the `namespacedType` query parameter to the request. You must either use `*/*`, to return all attachments, or the namespace must be one of the ones returned from the `namespaces` endpoint. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        namespacedType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(ListBeaconAttachmentsResponseSchema),
  postV1beta1BeaconNameAttachments: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{beaconName}/attachments',
      tags: ['beacons'],
      description:
        'Associates the given data with the specified beacon. Attachment data must contain two parts: - A namespaced type. - The actual attachment data itself. The namespaced type consists of two parts, the namespace and the type. The namespace must be one of the values returned by the `namespaces` endpoint, while the type can be a string of any characters except for the forward slash (`/`) up to 100 characters in length. Attachment data can be up to 1024 bytes long. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
    .output(BeaconAttachmentSchema),
  postV1beta1BeaconNameAttachmentsBatchDelete: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{beaconName}/attachments:batchDelete',
      tags: ['beacons'],
      description:
        'Deletes multiple attachments on a given beacon. This operation is permanent and cannot be undone. You can optionally specify `namespacedType` to choose which attachments should be deleted. If you do not specify `namespacedType`, all your attachments on the given beacon will be deleted. You also may explicitly specify `*/*` to delete all. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        namespacedType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(DeleteAttachmentsResponseSchema),
  getV1beta1BeaconNameDiagnostics: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{beaconName}/diagnostics',
      tags: ['beacons'],
      description:
        'List the diagnostics for a single beacon. You can also list diagnostics for all the beacons owned by your Google Developers Console project by using the beacon name `beacons/-`. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        alertFilter: v.optional(
          v.picklist(['ALERT_UNSPECIFIED', 'WRONG_LOCATION', 'LOW_BATTERY', 'LOW_ACTIVITY']),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(ListDiagnosticsResponseSchema),
  postV1beta1BeaconNameActivate: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{beaconName}:activate',
      tags: ['beacons'],
      description:
        'Activates a beacon. A beacon that is active will return information and attachment data when queried via `beaconinfo.getforobserved`. Calling this method on an already active beacon will do nothing (but will return a successful response code). Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV1beta1BeaconNameDeactivate: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{beaconName}:deactivate',
      tags: ['beacons'],
      description:
        'Deactivates a beacon. Once deactivated, the API will not return information nor attachment data for the beacon when queried via `beaconinfo.getforobserved`. Calling this method on an already inactive beacon will do nothing (but will return a successful response code). Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV1beta1BeaconNameDecommission: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{beaconName}:decommission',
      tags: ['beacons'],
      description:
        'Decommissions the specified beacon in the service. This beacon will no longer be returned from `beaconinfo.getforobserved`. This operation is permanent -- you will not be able to re-register a beacon with this ID again. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        beaconName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  putV1beta1NamespaceName: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/{namespaceName}',
      tags: ['namespaces'],
      description:
        'Updates the information about the specified namespace. Only the namespace visibility can be updated.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        namespaceName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
    .output(NamespaceSchema),
}
