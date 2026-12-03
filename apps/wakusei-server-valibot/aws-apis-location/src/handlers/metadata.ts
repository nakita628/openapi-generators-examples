import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiKeyRestrictionsAllowActionsListSchema,
  ApiKeyRestrictionsAllowReferersListSchema,
  ApiKeyRestrictionsAllowResourcesListSchema,
  CreateKeyResponseSchema,
  DeleteKeyResponseSchema,
  DescribeKeyResponseSchema,
  ListKeysResponseSchema,
  StatusSchema,
  TagValueSchema,
  UpdateKeyResponseSchema,
} from '../components'

export const postMetadataV0Keys = os
  .route({
    method: 'POST',
    path: '/metadata/v0/keys',
    description:
      '<p>Creates an API key resource in your Amazon Web Services account, which lets you grant <code>geo:GetMap*</code> actions for Amazon Location Map resources to the API key bearer.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('An optional description for the API key resource.'),
        ),
      ),
      ExpireTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
          ),
        ),
      ),
      KeyName: v.pipe(
        v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
        ),
      ),
      NoExpiry: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
          ),
        ),
      ),
      Restrictions: v.pipe(
        v.partial(
          v.object({
            AllowActions: v.intersect([
              ApiKeyRestrictionsAllowActionsListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
                ),
              ),
            ]),
            AllowReferers: v.intersect([
              ApiKeyRestrictionsAllowReferersListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
                ),
              ),
            ]),
            AllowResources: v.intersect([
              ApiKeyRestrictionsAllowResourcesListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(CreateKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataV0KeysKeyName = os
  .route({
    method: 'GET',
    path: '/metadata/v0/keys/{KeyName}',
    description:
      '<p>Retrieves the API key resource details.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      KeyName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  )
  .output(DescribeKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetadataV0KeysKeyName = os
  .route({
    method: 'DELETE',
    path: '/metadata/v0/keys/{KeyName}',
    description:
      'Deletes the specified API key. The API key must have been deactivated more than 90 days previously.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      KeyName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  )
  .output(DeleteKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMetadataV0KeysKeyName = os
  .route({
    method: 'PATCH',
    path: '/metadata/v0/keys/{KeyName}',
    description:
      '<p>Updates the specified properties of a given API key resource.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      KeyName: v.pipe(v.string(), v.regex(/^[-._\w]+$/), v.minCodePoints(1), v.maxCodePoints(100)),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('Updates the description for the API key resource.'),
        ),
      ),
      ExpireTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
          ),
        ),
      ),
      ForceUpdate: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
          ),
        ),
      ),
      NoExpiry: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
          ),
        ),
      ),
      Restrictions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AllowActions: v.intersect([
                ApiKeyRestrictionsAllowActionsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A list of allowed actions that an API key resource grants permissions to perform</p> <note> <p>Currently, the only valid action is <code>geo:GetMap*</code> as an input to the list. For example, <code>["geo:GetMap*"]</code> is valid but <code>["geo:GetMapTile"]</code> is not.</p> </note>',
                  ),
                ),
              ]),
              AllowReferers: v.intersect([
                ApiKeyRestrictionsAllowReferersListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>An optional list of allowed HTTP referers for which requests must originate from. Requests using this API key from other domains will not be allowed.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9) or any symbols in this list <code>$\\-._+!*`(),;/?:@=&amp;</code> </p> </li> <li> <p>May contain a percent (%) if followed by 2 hexadecimal digits (A-F, a-f, 0-9); this is used for URL encoding purposes.</p> </li> <li> <p>May contain wildcard characters question mark (?) and asterisk (*).</p> <p>Question mark (?) will replace any single character (including hexadecimal digits).</p> <p>Asterisk (*) will replace any multiple characters (including multiple hexadecimal digits).</p> </li> <li> <p>No spaces allowed. For example, <code>https://example.com</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
              AllowResources: v.intersect([
                ApiKeyRestrictionsAllowResourcesListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A list of allowed resource ARNs that a API key bearer can perform actions on</p> <p>For more information about ARN format, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p> <note> <p>In this preview, you can allow only map resources.</p> </note> <p>Requirements:</p> <ul> <li> <p>Must be prefixed with <code>arn</code>.</p> </li> <li> <p> <code>partition</code> and <code>service</code> must not be empty and should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>region</code> and <code>account-id</code> can be empty or should begin with only alphanumeric characters (A–Z, a–z, 0–9) and contain only alphanumeric numbers, hyphens (-) and periods (.).</p> </li> <li> <p> <code>resource-id</code> can begin with any character except for forward slash (/) and contain any characters after, including forward slashes to form a path.</p> <p> <code>resource-id</code> can also include wildcard characters, denoted by an asterisk (*).</p> </li> <li> <p> <code>arn</code>, <code>partition</code>, <code>service</code>, <code>region</code>, <code>account-id</code> and <code>resource-id</code> must be delimited by a colon (:).</p> </li> <li> <p>No spaces allowed. For example, <code>arn:aws:geo:region:<i>account-id</i>:map/ExampleMap*</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataV0ListKeys = os
  .route({
    method: 'POST',
    path: '/metadata/v0/list-keys',
    description:
      '<p>Lists API key resources in your Amazon Web Services account.</p> <important> <p>The API keys feature is in preview. We may add, change, or remove features before announcing general availability. For more information, see <a href="https://docs.aws.amazon.com/location/latest/developerguide/using-apikeys.html">Using API keys</a>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.pipe(
          v.partial(
            v.object({
              KeyStatus: v.intersect([
                StatusSchema,
                v.pipe(
                  v.any(),
                  v.description('Filter on <code>Active</code> or <code>Expired</code> API keys.'),
                ),
              ]),
            }),
          ),
          v.description('Options for filtering API keys.'),
        ),
      ),
    }),
  )
  .output(ListKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
