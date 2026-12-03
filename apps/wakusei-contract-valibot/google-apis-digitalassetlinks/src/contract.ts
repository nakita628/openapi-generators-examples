import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AssetSchema,
  BulkCheckResponseSchema,
  CheckResponseSchema,
  ListResponseSchema,
  StatementTemplateSchema,
} from './components'

export const contract = {
  postV1AssetlinksBulkCheck: oc
    .route({
      method: 'POST',
      path: '/v1/assetlinks:bulkCheck',
      tags: ['assetlinks'],
      description:
        'Send a bundle of statement checks in a single RPC to minimize latency and service load. Statements need not be all for the same source and/or target. We recommend using this method when you need to check more than one statement in a short period of time.',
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
        allowGoogleInternalDataSources: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Same configuration as in Check request, all statements checks will use same configurations.',
            ),
          ),
        ),
        defaultRelation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If specified, will be used in any given template statement that doesn’t specify a relation.',
            ),
          ),
        ),
        defaultSource: v.optional(AssetSchema),
        defaultTarget: v.optional(AssetSchema),
        skipCacheLookup: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Same configuration as in Check request, all statements checks will use same configurations.',
            ),
          ),
        ),
        statements: v.optional(
          v.pipe(
            v.array(StatementTemplateSchema),
            v.description(
              'List of statements to check. For each statement, you can omit a field if the corresponding default_* field below was supplied. Minimum 1 statement; maximum 1,000 statements. Any additional statements will be ignored.',
            ),
          ),
        ),
      }),
    )
    .output(BulkCheckResponseSchema),
  getV1AssetlinksCheck: oc
    .route({
      method: 'GET',
      path: '/v1/assetlinks:check',
      tags: ['assetlinks'],
      description:
        "Determines whether the specified (directional) relationship exists between the specified source and target assets. The relation describes the intent of the link between the two assets as claimed by the source asset. An example for such relationships is the delegation of privileges or permissions. This command is most often used by infrastructure systems to check preconditions for an action. For example, a client may want to know if it is OK to send a web URL to a particular mobile app instead. The client can check for the relevant asset link from the website to the mobile app to decide if the operation should be allowed. A note about security: if you specify a secure asset as the source, such as an HTTPS website or an Android app, the API will ensure that any statements used to generate the response have been made in a secure way by the owner of that asset. Conversely, if the source asset is an insecure HTTP website (that is, the URL starts with `http://` instead of `https://`), the API cannot verify its statements securely, and it is not possible to ensure that the website's statements have not been altered by a third party. For more information, see the [Digital Asset Links technical design specification](https://github.com/google/digitalassetlinks/blob/master/well-known/details.md).",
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
        relation: v.optional(v.string()),
        'source.androidApp.certificate.sha256Fingerprint': v.optional(v.string()),
        'source.androidApp.packageName': v.optional(v.string()),
        'source.web.site': v.optional(v.string()),
        'target.androidApp.certificate.sha256Fingerprint': v.optional(v.string()),
        'target.androidApp.packageName': v.optional(v.string()),
        'target.web.site': v.optional(v.string()),
      }),
    )
    .output(CheckResponseSchema),
  getV1StatementsList: oc
    .route({
      method: 'GET',
      path: '/v1/statements:list',
      tags: ['statements'],
      description:
        'Retrieves a list of all statements from a given source that match the specified target and statement string. The API guarantees that all statements with secure source assets, such as HTTPS websites or Android apps, have been made in a secure way by the owner of those assets, as described in the [Digital Asset Links technical design specification](https://github.com/google/digitalassetlinks/blob/master/well-known/details.md). Specifically, you should consider that for insecure websites (that is, where the URL starts with `http://` instead of `https://`), this guarantee cannot be made. The `List` command is most useful in cases where the API client wants to know all the ways in which two assets are related, or enumerate all the relationships from a particular source asset. Example: a feature that helps users navigate to related items. When a mobile app is running on a device, the feature would make it easy to navigate to the corresponding web site or Google+ profile.',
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
        relation: v.optional(v.string()),
        'source.androidApp.certificate.sha256Fingerprint': v.optional(v.string()),
        'source.androidApp.packageName': v.optional(v.string()),
        'source.web.site': v.optional(v.string()),
      }),
    )
    .output(ListResponseSchema),
}
