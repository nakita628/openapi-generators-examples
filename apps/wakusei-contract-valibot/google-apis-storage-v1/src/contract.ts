import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AnywhereCacheSchema,
  AnywhereCachesSchema,
  BucketAccessControlSchema,
  BucketAccessControlsSchema,
  BucketSchema,
  BucketsSchema,
  ChannelSchema,
  ExprSchema,
  FolderSchema,
  FoldersSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  HmacKeyMetadataSchema,
  HmacKeySchema,
  HmacKeysMetadataSchema,
  ManagedFolderSchema,
  ManagedFoldersSchema,
  NotificationSchema,
  NotificationsSchema,
  ObjectAccessControlSchema,
  ObjectAccessControlsSchema,
  ObjectSchema,
  ObjectsSchema,
  PolicySchema,
  RewriteResponseSchema,
  ServiceAccountSchema,
  TestIamPermissionsResponseSchema,
} from './components'

export const contract = {
  getB: oc
    .route({
      method: 'GET',
      path: '/b',
      tags: ['buckets'],
      description: 'Retrieves a list of buckets for a given project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        project: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        prefix: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
      }),
    )
    .output(BucketsSchema),
  postB: oc
    .route({
      method: 'POST',
      path: '/b',
      tags: ['buckets'],
      description: 'Creates a new bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        project: v.string(),
        enableObjectRetention: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        predefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'private',
            'projectPrivate',
            'publicRead',
            'publicReadWrite',
          ]),
        ),
        predefinedDefaultObjectAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(BucketAccessControlSchema),
            v.description('Access controls on the bucket.'),
          ),
        ),
        autoclass: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not Autoclass is enabled on this bucket'),
                ),
                terminalStorageClass: v.pipe(
                  v.string(),
                  v.description(
                    'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
                  ),
                ),
                terminalStorageClassUpdateTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
                  ),
                ),
                toggleTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
                  ),
                ),
              }),
            ),
            v.description("The bucket's Autoclass configuration."),
          ),
        ),
        billing: v.optional(
          v.pipe(
            v.partial(
              v.object({
                requesterPays: v.pipe(
                  v.boolean(),
                  v.description('When set to true, Requester Pays is enabled for this bucket.'),
                ),
              }),
            ),
            v.description("The bucket's billing configuration."),
          ),
        ),
        cors: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  maxAgeSeconds: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                    ),
                  ),
                  method: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                    ),
                  ),
                  origin: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                    ),
                  ),
                  responseHeader: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                    ),
                  ),
                }),
              ),
            ),
            v.description("The bucket's Cross-Origin Resource Sharing (CORS) configuration."),
          ),
        ),
        customPlacementConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dataLocations: v.pipe(
                  v.array(v.string()),
                  v.description('The list of regional locations in which data is placed.'),
                ),
              }),
            ),
            v.description("The bucket's custom placement configuration for Custom Dual Regions."),
          ),
        ),
        defaultEventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
            ),
          ),
        ),
        defaultObjectAcl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description(
              'Default access controls to apply to new objects when no ACL is provided.',
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultKmsKeyName: v.pipe(
                  v.string(),
                  v.description(
                    'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
                  ),
                ),
              }),
            ),
            v.description('Encryption configuration for a bucket.'),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the bucket.'))),
        hierarchicalNamespace: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'When set to true, hierarchical namespace is enabled for this bucket.',
                  ),
                ),
              }),
            ),
            v.description("The bucket's hierarchical namespace configuration."),
          ),
        ),
        iamConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                bucketPolicyOnly: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set, access is controlled only by bucket-level or above IAM policies.',
                        ),
                      ),
                      lockedTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
                  ),
                ),
                publicAccessPrevention: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
                  ),
                ),
                uniformBucketLevelAccess: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set, access is controlled only by bucket-level or above IAM policies.',
                        ),
                      ),
                      lockedTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                        ),
                      ),
                    }),
                  ),
                  v.description("The bucket's uniform bucket-level access configuration."),
                ),
              }),
            ),
            v.description("The bucket's IAM configuration."),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the bucket. For buckets, the id and name properties are the same.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#bucket'),
            v.description('The kind of item this is. For buckets, this is always storage#bucket.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.description('An individual label entry.'))),
            v.description('User-provided labels, in key/value pairs.'),
          ),
        ),
        lifecycle: v.optional(
          v.pipe(
            v.partial(
              v.object({
                rule: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        action: v.pipe(
                          v.partial(
                            v.object({
                              storageClass: v.pipe(
                                v.string(),
                                v.description(
                                  'Target storage class. Required iff the type of the action is SetStorageClass.',
                                ),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                                ),
                              ),
                            }),
                          ),
                          v.description('The action to take.'),
                        ),
                        condition: v.pipe(
                          v.partial(
                            v.object({
                              age: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                                ),
                              ),
                              createdBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                                ),
                              ),
                              customTimeBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                                ),
                              ),
                              daysSinceCustomTime: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                                ),
                              ),
                              daysSinceNoncurrentTime: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                                ),
                              ),
                              isLive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                                ),
                              ),
                              matchesPattern: v.pipe(
                                v.string(),
                                v.description(
                                  'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                                ),
                              ),
                              matchesPrefix: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                                ),
                              ),
                              matchesStorageClass: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                                ),
                              ),
                              matchesSuffix: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                                ),
                              ),
                              noncurrentTimeBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                                ),
                              ),
                              numNewerVersions: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                                ),
                              ),
                            }),
                          ),
                          v.description('The condition(s) under which the action will be taken.'),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's lifecycle configuration. See lifecycle management for more information.",
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
            ),
          ),
        ),
        locationType: v.optional(
          v.pipe(v.string(), v.description('The type of the bucket location.')),
        ),
        logging: v.optional(
          v.pipe(
            v.partial(
              v.object({
                logBucket: v.pipe(
                  v.string(),
                  v.description(
                    "The destination bucket where the current bucket's logs should be placed.",
                  ),
                ),
                logObjectPrefix: v.pipe(
                  v.string(),
                  v.description('A prefix for log object names.'),
                ),
              }),
            ),
            v.description(
              "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
            ),
          ),
        ),
        metageneration: v.optional(
          v.pipe(v.string(), v.description('The metadata generation of this bucket.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the bucket.'))),
        objectRetention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description("The bucket's object retention mode. Can be Enabled."),
                ),
              }),
            ),
            v.description("The bucket's object retention config."),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(
                  v.string(),
                  v.description('The entity, in the form project-owner-projectId.'),
                ),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              "The owner of the bucket. This is always the project team's owner group.",
            ),
          ),
        ),
        projectNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The project number of the project the bucket belongs to.'),
          ),
        ),
        retentionPolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effectiveTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
                  ),
                ),
                isLocked: v.pipe(
                  v.boolean(),
                  v.description('Once locked, an object retention policy cannot be modified.'),
                ),
                retentionPeriod: v.pipe(
                  v.string(),
                  v.description(
                    'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
            ),
          ),
        ),
        rpo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
            ),
          ),
        ),
        satisfiesPZS: v.optional(v.pipe(v.boolean(), v.description('Reserved for future use.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this bucket.'))),
        softDeletePolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effectiveTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
                  ),
                ),
                retentionDurationSeconds: v.pipe(
                  v.string(),
                  v.description(
                    'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
            ),
          ),
        ),
        storageClass: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the bucket in RFC 3339 format.'),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The modification time of the bucket in RFC 3339 format.'),
          ),
        ),
        versioning: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('While set to true, versioning is fully enabled for this bucket.'),
                ),
              }),
            ),
            v.description("The bucket's versioning configuration."),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mainPageSuffix: v.pipe(
                  v.string(),
                  v.description(
                    "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
                  ),
                ),
                notFoundPage: v.pipe(
                  v.string(),
                  v.description(
                    'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
            ),
          ),
        ),
      }),
    )
    .output(BucketSchema),
  getBBucket: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}',
      tags: ['buckets'],
      description: 'Returns metadata for the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
      }),
    )
    .output(BucketSchema),
  putBBucket: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}',
      tags: ['buckets'],
      description:
        'Updates a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        predefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'private',
            'projectPrivate',
            'publicRead',
            'publicReadWrite',
          ]),
        ),
        predefinedDefaultObjectAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(BucketAccessControlSchema),
            v.description('Access controls on the bucket.'),
          ),
        ),
        autoclass: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not Autoclass is enabled on this bucket'),
                ),
                terminalStorageClass: v.pipe(
                  v.string(),
                  v.description(
                    'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
                  ),
                ),
                terminalStorageClassUpdateTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
                  ),
                ),
                toggleTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
                  ),
                ),
              }),
            ),
            v.description("The bucket's Autoclass configuration."),
          ),
        ),
        billing: v.optional(
          v.pipe(
            v.partial(
              v.object({
                requesterPays: v.pipe(
                  v.boolean(),
                  v.description('When set to true, Requester Pays is enabled for this bucket.'),
                ),
              }),
            ),
            v.description("The bucket's billing configuration."),
          ),
        ),
        cors: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  maxAgeSeconds: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                    ),
                  ),
                  method: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                    ),
                  ),
                  origin: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                    ),
                  ),
                  responseHeader: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                    ),
                  ),
                }),
              ),
            ),
            v.description("The bucket's Cross-Origin Resource Sharing (CORS) configuration."),
          ),
        ),
        customPlacementConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dataLocations: v.pipe(
                  v.array(v.string()),
                  v.description('The list of regional locations in which data is placed.'),
                ),
              }),
            ),
            v.description("The bucket's custom placement configuration for Custom Dual Regions."),
          ),
        ),
        defaultEventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
            ),
          ),
        ),
        defaultObjectAcl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description(
              'Default access controls to apply to new objects when no ACL is provided.',
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultKmsKeyName: v.pipe(
                  v.string(),
                  v.description(
                    'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
                  ),
                ),
              }),
            ),
            v.description('Encryption configuration for a bucket.'),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the bucket.'))),
        hierarchicalNamespace: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'When set to true, hierarchical namespace is enabled for this bucket.',
                  ),
                ),
              }),
            ),
            v.description("The bucket's hierarchical namespace configuration."),
          ),
        ),
        iamConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                bucketPolicyOnly: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set, access is controlled only by bucket-level or above IAM policies.',
                        ),
                      ),
                      lockedTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
                  ),
                ),
                publicAccessPrevention: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
                  ),
                ),
                uniformBucketLevelAccess: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set, access is controlled only by bucket-level or above IAM policies.',
                        ),
                      ),
                      lockedTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                        ),
                      ),
                    }),
                  ),
                  v.description("The bucket's uniform bucket-level access configuration."),
                ),
              }),
            ),
            v.description("The bucket's IAM configuration."),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the bucket. For buckets, the id and name properties are the same.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#bucket'),
            v.description('The kind of item this is. For buckets, this is always storage#bucket.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.description('An individual label entry.'))),
            v.description('User-provided labels, in key/value pairs.'),
          ),
        ),
        lifecycle: v.optional(
          v.pipe(
            v.partial(
              v.object({
                rule: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        action: v.pipe(
                          v.partial(
                            v.object({
                              storageClass: v.pipe(
                                v.string(),
                                v.description(
                                  'Target storage class. Required iff the type of the action is SetStorageClass.',
                                ),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                                ),
                              ),
                            }),
                          ),
                          v.description('The action to take.'),
                        ),
                        condition: v.pipe(
                          v.partial(
                            v.object({
                              age: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                                ),
                              ),
                              createdBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                                ),
                              ),
                              customTimeBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                                ),
                              ),
                              daysSinceCustomTime: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                                ),
                              ),
                              daysSinceNoncurrentTime: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                                ),
                              ),
                              isLive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                                ),
                              ),
                              matchesPattern: v.pipe(
                                v.string(),
                                v.description(
                                  'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                                ),
                              ),
                              matchesPrefix: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                                ),
                              ),
                              matchesStorageClass: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                                ),
                              ),
                              matchesSuffix: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                                ),
                              ),
                              noncurrentTimeBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                                ),
                              ),
                              numNewerVersions: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                                ),
                              ),
                            }),
                          ),
                          v.description('The condition(s) under which the action will be taken.'),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's lifecycle configuration. See lifecycle management for more information.",
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
            ),
          ),
        ),
        locationType: v.optional(
          v.pipe(v.string(), v.description('The type of the bucket location.')),
        ),
        logging: v.optional(
          v.pipe(
            v.partial(
              v.object({
                logBucket: v.pipe(
                  v.string(),
                  v.description(
                    "The destination bucket where the current bucket's logs should be placed.",
                  ),
                ),
                logObjectPrefix: v.pipe(
                  v.string(),
                  v.description('A prefix for log object names.'),
                ),
              }),
            ),
            v.description(
              "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
            ),
          ),
        ),
        metageneration: v.optional(
          v.pipe(v.string(), v.description('The metadata generation of this bucket.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the bucket.'))),
        objectRetention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description("The bucket's object retention mode. Can be Enabled."),
                ),
              }),
            ),
            v.description("The bucket's object retention config."),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(
                  v.string(),
                  v.description('The entity, in the form project-owner-projectId.'),
                ),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              "The owner of the bucket. This is always the project team's owner group.",
            ),
          ),
        ),
        projectNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The project number of the project the bucket belongs to.'),
          ),
        ),
        retentionPolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effectiveTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
                  ),
                ),
                isLocked: v.pipe(
                  v.boolean(),
                  v.description('Once locked, an object retention policy cannot be modified.'),
                ),
                retentionPeriod: v.pipe(
                  v.string(),
                  v.description(
                    'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
            ),
          ),
        ),
        rpo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
            ),
          ),
        ),
        satisfiesPZS: v.optional(v.pipe(v.boolean(), v.description('Reserved for future use.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this bucket.'))),
        softDeletePolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effectiveTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
                  ),
                ),
                retentionDurationSeconds: v.pipe(
                  v.string(),
                  v.description(
                    'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
            ),
          ),
        ),
        storageClass: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the bucket in RFC 3339 format.'),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The modification time of the bucket in RFC 3339 format.'),
          ),
        ),
        versioning: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('While set to true, versioning is fully enabled for this bucket.'),
                ),
              }),
            ),
            v.description("The bucket's versioning configuration."),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mainPageSuffix: v.pipe(
                  v.string(),
                  v.description(
                    "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
                  ),
                ),
                notFoundPage: v.pipe(
                  v.string(),
                  v.description(
                    'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
            ),
          ),
        ),
      }),
    )
    .output(BucketSchema),
  deleteBBucket: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}',
      tags: ['buckets'],
      description: 'Permanently deletes an empty bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
  patchBBucket: oc
    .route({
      method: 'PATCH',
      path: '/b/{bucket}',
      tags: ['buckets'],
      description:
        'Patches a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        predefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'private',
            'projectPrivate',
            'publicRead',
            'publicReadWrite',
          ]),
        ),
        predefinedDefaultObjectAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(BucketAccessControlSchema),
            v.description('Access controls on the bucket.'),
          ),
        ),
        autoclass: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not Autoclass is enabled on this bucket'),
                ),
                terminalStorageClass: v.pipe(
                  v.string(),
                  v.description(
                    'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
                  ),
                ),
                terminalStorageClassUpdateTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
                  ),
                ),
                toggleTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
                  ),
                ),
              }),
            ),
            v.description("The bucket's Autoclass configuration."),
          ),
        ),
        billing: v.optional(
          v.pipe(
            v.partial(
              v.object({
                requesterPays: v.pipe(
                  v.boolean(),
                  v.description('When set to true, Requester Pays is enabled for this bucket.'),
                ),
              }),
            ),
            v.description("The bucket's billing configuration."),
          ),
        ),
        cors: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  maxAgeSeconds: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                    ),
                  ),
                  method: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                    ),
                  ),
                  origin: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                    ),
                  ),
                  responseHeader: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                    ),
                  ),
                }),
              ),
            ),
            v.description("The bucket's Cross-Origin Resource Sharing (CORS) configuration."),
          ),
        ),
        customPlacementConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dataLocations: v.pipe(
                  v.array(v.string()),
                  v.description('The list of regional locations in which data is placed.'),
                ),
              }),
            ),
            v.description("The bucket's custom placement configuration for Custom Dual Regions."),
          ),
        ),
        defaultEventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
            ),
          ),
        ),
        defaultObjectAcl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description(
              'Default access controls to apply to new objects when no ACL is provided.',
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultKmsKeyName: v.pipe(
                  v.string(),
                  v.description(
                    'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
                  ),
                ),
              }),
            ),
            v.description('Encryption configuration for a bucket.'),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the bucket.'))),
        hierarchicalNamespace: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'When set to true, hierarchical namespace is enabled for this bucket.',
                  ),
                ),
              }),
            ),
            v.description("The bucket's hierarchical namespace configuration."),
          ),
        ),
        iamConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                bucketPolicyOnly: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set, access is controlled only by bucket-level or above IAM policies.',
                        ),
                      ),
                      lockedTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
                  ),
                ),
                publicAccessPrevention: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
                  ),
                ),
                uniformBucketLevelAccess: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set, access is controlled only by bucket-level or above IAM policies.',
                        ),
                      ),
                      lockedTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                        ),
                      ),
                    }),
                  ),
                  v.description("The bucket's uniform bucket-level access configuration."),
                ),
              }),
            ),
            v.description("The bucket's IAM configuration."),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the bucket. For buckets, the id and name properties are the same.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#bucket'),
            v.description('The kind of item this is. For buckets, this is always storage#bucket.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.description('An individual label entry.'))),
            v.description('User-provided labels, in key/value pairs.'),
          ),
        ),
        lifecycle: v.optional(
          v.pipe(
            v.partial(
              v.object({
                rule: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        action: v.pipe(
                          v.partial(
                            v.object({
                              storageClass: v.pipe(
                                v.string(),
                                v.description(
                                  'Target storage class. Required iff the type of the action is SetStorageClass.',
                                ),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                                ),
                              ),
                            }),
                          ),
                          v.description('The action to take.'),
                        ),
                        condition: v.pipe(
                          v.partial(
                            v.object({
                              age: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                                ),
                              ),
                              createdBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                                ),
                              ),
                              customTimeBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                                ),
                              ),
                              daysSinceCustomTime: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                                ),
                              ),
                              daysSinceNoncurrentTime: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                                ),
                              ),
                              isLive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                                ),
                              ),
                              matchesPattern: v.pipe(
                                v.string(),
                                v.description(
                                  'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                                ),
                              ),
                              matchesPrefix: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                                ),
                              ),
                              matchesStorageClass: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                                ),
                              ),
                              matchesSuffix: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                                ),
                              ),
                              noncurrentTimeBefore: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                                ),
                              ),
                              numNewerVersions: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description(
                                  'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                                ),
                              ),
                            }),
                          ),
                          v.description('The condition(s) under which the action will be taken.'),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's lifecycle configuration. See lifecycle management for more information.",
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
            ),
          ),
        ),
        locationType: v.optional(
          v.pipe(v.string(), v.description('The type of the bucket location.')),
        ),
        logging: v.optional(
          v.pipe(
            v.partial(
              v.object({
                logBucket: v.pipe(
                  v.string(),
                  v.description(
                    "The destination bucket where the current bucket's logs should be placed.",
                  ),
                ),
                logObjectPrefix: v.pipe(
                  v.string(),
                  v.description('A prefix for log object names.'),
                ),
              }),
            ),
            v.description(
              "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
            ),
          ),
        ),
        metageneration: v.optional(
          v.pipe(v.string(), v.description('The metadata generation of this bucket.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the bucket.'))),
        objectRetention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description("The bucket's object retention mode. Can be Enabled."),
                ),
              }),
            ),
            v.description("The bucket's object retention config."),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(
                  v.string(),
                  v.description('The entity, in the form project-owner-projectId.'),
                ),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              "The owner of the bucket. This is always the project team's owner group.",
            ),
          ),
        ),
        projectNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('The project number of the project the bucket belongs to.'),
          ),
        ),
        retentionPolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effectiveTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
                  ),
                ),
                isLocked: v.pipe(
                  v.boolean(),
                  v.description('Once locked, an object retention policy cannot be modified.'),
                ),
                retentionPeriod: v.pipe(
                  v.string(),
                  v.description(
                    'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
            ),
          ),
        ),
        rpo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
            ),
          ),
        ),
        satisfiesPZS: v.optional(v.pipe(v.boolean(), v.description('Reserved for future use.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this bucket.'))),
        softDeletePolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effectiveTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
                  ),
                ),
                retentionDurationSeconds: v.pipe(
                  v.string(),
                  v.description(
                    'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
            ),
          ),
        ),
        storageClass: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the bucket in RFC 3339 format.'),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The modification time of the bucket in RFC 3339 format.'),
          ),
        ),
        versioning: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('While set to true, versioning is fully enabled for this bucket.'),
                ),
              }),
            ),
            v.description("The bucket's versioning configuration."),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mainPageSuffix: v.pipe(
                  v.string(),
                  v.description(
                    "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
                  ),
                ),
                notFoundPage: v.pipe(
                  v.string(),
                  v.description(
                    'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
                  ),
                ),
              }),
            ),
            v.description(
              "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
            ),
          ),
        ),
      }),
    )
    .output(BucketSchema),
  getBBucketAcl: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/acl',
      tags: ['bucketAccessControls'],
      description: 'Retrieves ACL entries on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(BucketAccessControlsSchema),
  postBBucketAcl: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/acl',
      tags: ['bucketAccessControls'],
      description: 'Creates a new ACL entry on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
            ),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#bucketAccessControl'),
            v.description(
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
            ),
          ),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(BucketAccessControlSchema),
  getBBucketAclEntity: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/acl/{entity}',
      tags: ['bucketAccessControls'],
      description: 'Returns the ACL entry for the specified entity on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(BucketAccessControlSchema),
  putBBucketAclEntity: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}/acl/{entity}',
      tags: ['bucketAccessControls'],
      description: 'Updates an ACL entry on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#bucketAccessControl'),
            v.description(
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
            ),
          ),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(BucketAccessControlSchema),
  deleteBBucketAclEntity: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}/acl/{entity}',
      tags: ['bucketAccessControls'],
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
  patchBBucketAclEntity: oc
    .route({
      method: 'PATCH',
      path: '/b/{bucket}/acl/{entity}',
      tags: ['bucketAccessControls'],
      description: 'Patches an ACL entry on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#bucketAccessControl'),
            v.description(
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
            ),
          ),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(BucketAccessControlSchema),
  getBBucketAnywhereCaches: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/anywhereCaches',
      tags: ['anywhereCaches'],
      description:
        'Returns a list of Anywhere Cache instances of the bucket matching the criteria.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AnywhereCachesSchema),
  postBBucketAnywhereCaches: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/anywhereCaches',
      tags: ['anywhereCaches'],
      description: 'Creates an Anywhere Cache instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        admissionPolicy: v.optional(
          v.pipe(v.string(), v.description('The cache-level entry admission policy.')),
        ),
        anywhereCacheId: v.optional(
          v.pipe(v.string(), v.description('The ID of the Anywhere cache instance.')),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the cache instance in RFC 3339 format.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#anywhereCache'),
            v.description(
              'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
            ),
          ),
        ),
        pendingUpdate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if the cache instance has an active Update long-running operation.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this cache instance.'))),
        state: v.optional(
          v.pipe(v.string(), v.description('The current state of the cache instance.')),
        ),
        ttl: v.optional(
          v.pipe(
            v.string(),
            v.description('The TTL of all cache entries in whole seconds. e.g., "7200s". '),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The modification time of the cache instance metadata in RFC 3339 format.',
            ),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The zone in which the cache instance is running. For example, us-central1-a.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getBBucketAnywhereCachesAnywhereCacheId: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/anywhereCaches/{anywhereCacheId}',
      tags: ['anywhereCaches'],
      description: 'Returns the metadata of an Anywhere Cache instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        anywhereCacheId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(AnywhereCacheSchema),
  patchBBucketAnywhereCachesAnywhereCacheId: oc
    .route({
      method: 'PATCH',
      path: '/b/{bucket}/anywhereCaches/{anywhereCacheId}',
      tags: ['anywhereCaches'],
      description: 'Updates the config(ttl and admissionPolicy) of an Anywhere Cache instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        anywhereCacheId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        admissionPolicy: v.optional(
          v.pipe(v.string(), v.description('The cache-level entry admission policy.')),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the cache instance in RFC 3339 format.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#anywhereCache'),
            v.description(
              'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
            ),
          ),
        ),
        pendingUpdate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if the cache instance has an active Update long-running operation.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this cache instance.'))),
        state: v.optional(
          v.pipe(v.string(), v.description('The current state of the cache instance.')),
        ),
        ttl: v.optional(
          v.pipe(
            v.string(),
            v.description('The TTL of all cache entries in whole seconds. e.g., "7200s". '),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The modification time of the cache instance metadata in RFC 3339 format.',
            ),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The zone in which the cache instance is running. For example, us-central1-a.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postBBucketAnywhereCachesAnywhereCacheIdDisable: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/anywhereCaches/{anywhereCacheId}/disable',
      tags: ['anywhereCaches'],
      description: 'Disables an Anywhere Cache instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        anywhereCacheId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(AnywhereCacheSchema),
  postBBucketAnywhereCachesAnywhereCacheIdPause: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/anywhereCaches/{anywhereCacheId}/pause',
      tags: ['anywhereCaches'],
      description: 'Pauses an Anywhere Cache instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        anywhereCacheId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(AnywhereCacheSchema),
  postBBucketAnywhereCachesAnywhereCacheIdResume: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/anywhereCaches/{anywhereCacheId}/resume',
      tags: ['anywhereCaches'],
      description: 'Resumes a paused or disabled Anywhere Cache instance.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        anywhereCacheId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(AnywhereCacheSchema),
  getBBucketDefaultObjectAcl: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/defaultObjectAcl',
      tags: ['defaultObjectAccessControls'],
      description: 'Retrieves default object ACL entries on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ObjectAccessControlsSchema),
  postBBucketDefaultObjectAcl: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/defaultObjectAcl',
      tags: ['defaultObjectAccessControls'],
      description: 'Creates a new default object ACL entry on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
            ),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description('The content generation of the object, if applied to an object.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#objectAccessControl'),
            v.description(
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
            ),
          ),
        ),
        object: v.optional(
          v.pipe(v.string(), v.description('The name of the object, if applied to an object.')),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(ObjectAccessControlSchema),
  getBBucketDefaultObjectAclEntity: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/defaultObjectAcl/{entity}',
      tags: ['defaultObjectAccessControls'],
      description:
        'Returns the default object ACL entry for the specified entity on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ObjectAccessControlSchema),
  putBBucketDefaultObjectAclEntity: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}/defaultObjectAcl/{entity}',
      tags: ['defaultObjectAccessControls'],
      description: 'Updates a default object ACL entry on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description('The content generation of the object, if applied to an object.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#objectAccessControl'),
            v.description(
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
            ),
          ),
        ),
        object: v.optional(
          v.pipe(v.string(), v.description('The name of the object, if applied to an object.')),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(ObjectAccessControlSchema),
  deleteBBucketDefaultObjectAclEntity: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}/defaultObjectAcl/{entity}',
      tags: ['defaultObjectAccessControls'],
      description:
        'Permanently deletes the default object ACL entry for the specified entity on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
  patchBBucketDefaultObjectAclEntity: oc
    .route({
      method: 'PATCH',
      path: '/b/{bucket}/defaultObjectAcl/{entity}',
      tags: ['defaultObjectAccessControls'],
      description: 'Patches a default object ACL entry on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description('The content generation of the object, if applied to an object.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#objectAccessControl'),
            v.description(
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
            ),
          ),
        ),
        object: v.optional(
          v.pipe(v.string(), v.description('The name of the object, if applied to an object.')),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(ObjectAccessControlSchema),
  getBBucketFolders: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/folders',
      tags: ['folders'],
      description:
        'Retrieves a list of folders matching the criteria. Only applicable to buckets with hierarchical namespace enabled.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        delimiter: v.optional(v.string()),
        endOffset: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        prefix: v.optional(v.string()),
        startOffset: v.optional(v.string()),
      }),
    )
    .output(FoldersSchema),
  postBBucketFolders: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/folders',
      tags: ['folders'],
      description:
        'Creates a new folder. Only applicable to buckets with hierarchical namespace enabled.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the folder in RFC 3339 format.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the folder, including the bucket name, folder name.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#folder'),
            v.description('The kind of item this is. For folders, this is always storage#folder.'),
          ),
        ),
        metageneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the metadata for this folder. Used for preconditions and for detecting changes in metadata.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the folder. Required if not specified by URL parameter.'),
          ),
        ),
        pendingRenameInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                operationId: v.pipe(
                  v.string(),
                  v.description('The ID of the rename folder operation.'),
                ),
              }),
            ),
            v.description(
              'Only present if the folder is part of an ongoing rename folder operation. Contains information which can be used to query the operation status.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this folder.'))),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The modification time of the folder metadata in RFC 3339 format.'),
          ),
        ),
      }),
    )
    .output(FolderSchema),
  getBBucketFoldersFolder: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/folders/{folder}',
      tags: ['folders'],
      description:
        'Returns metadata for the specified folder. Only applicable to buckets with hierarchical namespace enabled.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        folder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
      }),
    )
    .output(FolderSchema),
  deleteBBucketFoldersFolder: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}/folders/{folder}',
      tags: ['folders'],
      description:
        'Permanently deletes a folder. Only applicable to buckets with hierarchical namespace enabled.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        folder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
      }),
    ),
  postBBucketFoldersSourceFolderRenameToFoldersDestinationFolder: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/folders/{sourceFolder}/renameTo/folders/{destinationFolder}',
      tags: ['folders'],
      description:
        'Renames a source folder to a destination folder. Only applicable to buckets with hierarchical namespace enabled.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        sourceFolder: v.string(),
        destinationFolder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifSourceMetagenerationMatch: v.optional(v.string()),
        ifSourceMetagenerationNotMatch: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getBBucketIam: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/iam',
      tags: ['buckets'],
      description: 'Returns an IAM policy for the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        optionsRequestedPolicyVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        userProject: v.optional(v.string()),
      }),
    )
    .output(PolicySchema),
  putBBucketIam: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}/iam',
      tags: ['buckets'],
      description: 'Updates an IAM policy for the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        bindings: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  condition: v.pipe(
                    ExprSchema,
                    v.description(
                      'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
                    ),
                  ),
                  members: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                    ),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description(
                      'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'An association between a role, which comes with a set of permissions, and members who may assume that role.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1  Entity tag for the policy.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#policy'),
            v.description(
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The IAM policy format version.'),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  getBBucketIamTestPermissions: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/iam/testPermissions',
      tags: ['buckets'],
      description:
        'Tests a set of permissions on the given bucket to see which, if any, are held by the caller.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        permissions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        userProject: v.optional(v.string()),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
  postBBucketLockRetentionPolicy: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/lockRetentionPolicy',
      tags: ['buckets'],
      description: 'Locks retention policy on a bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.string(),
        userProject: v.optional(v.string()),
      }),
    )
    .output(BucketSchema),
  getBBucketManagedFolders: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/managedFolders',
      tags: ['managedFolders'],
      description: 'Lists managed folders in the given bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        prefix: v.optional(v.string()),
      }),
    )
    .output(ManagedFoldersSchema),
  postBBucketManagedFolders: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/managedFolders',
      tags: ['managedFolders'],
      description: 'Creates a new managed folder.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the managed folder in RFC 3339 format.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the managed folder, including the bucket name and managed folder name.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#managedFolder'),
            v.description(
              'The kind of item this is. For managed folders, this is always storage#managedFolder.',
            ),
          ),
        ),
        metageneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the managed folder. Required if not specified by URL parameter.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this managed folder.'))),
        updateTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last update time of the managed folder metadata in RFC 3339 format.',
            ),
          ),
        ),
      }),
    )
    .output(ManagedFolderSchema),
  getBBucketManagedFoldersManagedFolder: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/managedFolders/{managedFolder}',
      tags: ['managedFolders'],
      description: 'Returns metadata of the specified managed folder.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        managedFolder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
      }),
    )
    .output(ManagedFolderSchema),
  deleteBBucketManagedFoldersManagedFolder: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}/managedFolders/{managedFolder}',
      tags: ['managedFolders'],
      description: 'Permanently deletes a managed folder.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        managedFolder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
      }),
    ),
  getBBucketManagedFoldersManagedFolderIam: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/managedFolders/{managedFolder}/iam',
      tags: ['managedFolders'],
      description: 'Returns an IAM policy for the specified managed folder.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        managedFolder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        optionsRequestedPolicyVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        userProject: v.optional(v.string()),
      }),
    )
    .output(PolicySchema),
  putBBucketManagedFoldersManagedFolderIam: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}/managedFolders/{managedFolder}/iam',
      tags: ['managedFolders'],
      description: 'Updates an IAM policy for the specified managed folder.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        managedFolder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        bindings: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  condition: v.pipe(
                    ExprSchema,
                    v.description(
                      'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
                    ),
                  ),
                  members: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                    ),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description(
                      'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'An association between a role, which comes with a set of permissions, and members who may assume that role.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1  Entity tag for the policy.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#policy'),
            v.description(
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The IAM policy format version.'),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  getBBucketManagedFoldersManagedFolderIamTestPermissions: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/managedFolders/{managedFolder}/iam/testPermissions',
      tags: ['managedFolders'],
      description:
        'Tests a set of permissions on the given managed folder to see which, if any, are held by the caller.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        managedFolder: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        permissions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        userProject: v.optional(v.string()),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
  getBBucketNotificationConfigs: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/notificationConfigs',
      tags: ['notifications'],
      description: 'Retrieves a list of notification subscriptions for a given bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(NotificationsSchema),
  postBBucketNotificationConfigs: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/notificationConfigs',
      tags: ['notifications'],
      description: 'Creates a notification subscription for a given bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        custom_attributes: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'An optional list of additional attributes to attach to each Cloud PubSub message published for this notification subscription.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description('HTTP 1.1 Entity tag for this subscription notification.'),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If present, only send notifications about listed event types. If empty, sent notifications for all event types.',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the notification.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#notification'),
            v.description(
              'The kind of item this is. For notifications, this is always storage#notification.',
            ),
          ),
        ),
        object_name_prefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If present, only apply this notification configuration to object names that begin with this prefix.',
            ),
          ),
        ),
        payload_format: v.optional(
          v.pipe(
            v.optional(v.string(), 'JSON_API_V1'),
            v.description('The desired content of the Payload.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The canonical URL of this notification.')),
        ),
        topic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Cloud PubSub topic to which this subscription publishes. Formatted as: '//pubsub.googleapis.com/projects/{project-identifier}/topics/{my-topic}'",
            ),
          ),
        ),
      }),
    )
    .output(NotificationSchema),
  getBBucketNotificationConfigsNotification: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/notificationConfigs/{notification}',
      tags: ['notifications'],
      description: 'View a notification configuration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        notification: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(NotificationSchema),
  deleteBBucketNotificationConfigsNotification: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}/notificationConfigs/{notification}',
      tags: ['notifications'],
      description: 'Permanently deletes a notification subscription.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        notification: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
  getBBucketO: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/o',
      tags: ['objects'],
      description: 'Retrieves a list of objects matching the criteria.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        delimiter: v.optional(v.string()),
        endOffset: v.optional(v.string()),
        includeFoldersAsPrefixes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeTrailingDelimiter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        matchGlob: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        prefix: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        softDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        startOffset: v.optional(v.string()),
        userProject: v.optional(v.string()),
        versions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ObjectsSchema),
  postBBucketO: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/o',
      tags: ['objects'],
      description: 'Stores a new object and metadata.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        contentEncoding: v.optional(v.string()),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        kmsKeyName: v.optional(v.string()),
        name: v.optional(v.string()),
        predefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ObjectSchema),
  postBBucketOBulkRestore: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/o/bulkRestore',
      tags: ['objects'],
      description: 'Initiates a long-running bulk restore operation on the specified bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        allowOverwrite: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If false (default), the restore will not overwrite live objects with the same name at the destination. This means some deleted objects may be skipped. If true, live objects will be overwritten resulting in a noncurrent object (if versioning is enabled). If versioning is not enabled, overwriting the object will result in a soft-deleted object. In either case, if a noncurrent object already exists with the same name, a live version can be written without issue.',
            ),
          ),
        ),
        copySourceAcl: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, copies the source object's ACL; otherwise, uses the bucket's default object ACL. The default is false.",
            ),
          ),
        ),
        matchGlobs: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Restores only the objects matching any of the specified glob(s). If this parameter is not specified, all objects will be restored within the specified time range.',
            ),
          ),
        ),
        softDeletedAfterTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Restores only the objects that were soft-deleted after this time.'),
          ),
        ),
        softDeletedBeforeTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Restores only the objects that were soft-deleted before this time.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postBBucketOWatch: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/o/watch',
      tags: ['objects'],
      description: 'Watch for changes on all objects in a bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        delimiter: v.optional(v.string()),
        endOffset: v.optional(v.string()),
        includeTrailingDelimiter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        prefix: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        startOffset: v.optional(v.string()),
        userProject: v.optional(v.string()),
        versions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('Declares a new parameter by name.')),
            ),
            v.description('Additional parameters controlling delivery channel behavior. Optional.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of delivery mechanism used for this channel.'),
          ),
        ),
      }),
    )
    .output(ChannelSchema),
  getBBucketOObject: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/o/{object}',
      tags: ['objects'],
      description: 'Retrieves an object or its metadata.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        softDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ObjectSchema),
  putBBucketOObject: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}/o/{object}',
      tags: ['objects'],
      description: "Updates an object's metadata.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        overrideUnlockedRetention: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        predefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description('Access controls on the object.'),
          ),
        ),
        cacheControl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            ),
          ),
        ),
        componentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            ),
          ),
        ),
        contentDisposition: v.optional(
          v.pipe(v.string(), v.description('Content-Disposition of the object data.')),
        ),
        contentEncoding: v.optional(
          v.pipe(v.string(), v.description('Content-Encoding of the object data.')),
        ),
        contentLanguage: v.optional(
          v.pipe(v.string(), v.description('Content-Language of the object data.')),
        ),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            ),
          ),
        ),
        crc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        customTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('A timestamp in RFC 3339 format specified by the user for an object.'),
          ),
        ),
        customerEncryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                encryptionAlgorithm: v.pipe(v.string(), v.description('The encryption algorithm.')),
                keySha256: v.pipe(
                  v.string(),
                  v.description('SHA256 hash value of the encryption key.'),
                ),
              }),
            ),
            v.description(
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the object.'))),
        eventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            ),
          ),
        ),
        hardDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the object, including the bucket name, object name, and generation number.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#object'),
            v.description('The kind of item this is. For objects, this is always storage#object.'),
          ),
        ),
        kmsKeyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            ),
          ),
        ),
        md5Hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        mediaLink: v.optional(v.pipe(v.string(), v.description('Media download link.'))),
        metadata: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('An individual metadata entry.')),
            ),
            v.description('User-provided metadata, in key/value pairs.'),
          ),
        ),
        metageneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the object. Required if not specified by URL parameter.'),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(v.string(), v.description('The entity, in the form user-userId.')),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              'The owner of the object. This will always be the uploader of the object.',
            ),
          ),
        ),
        retention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                  ),
                ),
                retainUntilTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A time in RFC 3339 format until which object retention protects this object.',
                  ),
                ),
              }),
            ),
            v.description('A collection of object level retention parameters.'),
          ),
        ),
        retentionExpirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this object.'))),
        size: v.optional(v.pipe(v.string(), v.description('Content-Length of the data in bytes.'))),
        softDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the object became soft-deleted in RFC 3339 format.'),
          ),
        ),
        storageClass: v.optional(v.pipe(v.string(), v.description('Storage class of the object.'))),
        temporaryHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the object in RFC 3339 format.'),
          ),
        ),
        timeDeleted: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            ),
          ),
        ),
        timeStorageClassUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            ),
          ),
        ),
      }),
    )
    .output(ObjectSchema),
  deleteBBucketOObject: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}/o/{object}',
      tags: ['objects'],
      description:
        'Deletes an object and its metadata. Deletions are permanent if versioning is not enabled for the bucket, or if the generation parameter is used.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
  patchBBucketOObject: oc
    .route({
      method: 'PATCH',
      path: '/b/{bucket}/o/{object}',
      tags: ['objects'],
      description: "Patches an object's metadata.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        overrideUnlockedRetention: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        predefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description('Access controls on the object.'),
          ),
        ),
        cacheControl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            ),
          ),
        ),
        componentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            ),
          ),
        ),
        contentDisposition: v.optional(
          v.pipe(v.string(), v.description('Content-Disposition of the object data.')),
        ),
        contentEncoding: v.optional(
          v.pipe(v.string(), v.description('Content-Encoding of the object data.')),
        ),
        contentLanguage: v.optional(
          v.pipe(v.string(), v.description('Content-Language of the object data.')),
        ),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            ),
          ),
        ),
        crc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        customTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('A timestamp in RFC 3339 format specified by the user for an object.'),
          ),
        ),
        customerEncryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                encryptionAlgorithm: v.pipe(v.string(), v.description('The encryption algorithm.')),
                keySha256: v.pipe(
                  v.string(),
                  v.description('SHA256 hash value of the encryption key.'),
                ),
              }),
            ),
            v.description(
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the object.'))),
        eventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            ),
          ),
        ),
        hardDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the object, including the bucket name, object name, and generation number.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#object'),
            v.description('The kind of item this is. For objects, this is always storage#object.'),
          ),
        ),
        kmsKeyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            ),
          ),
        ),
        md5Hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        mediaLink: v.optional(v.pipe(v.string(), v.description('Media download link.'))),
        metadata: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('An individual metadata entry.')),
            ),
            v.description('User-provided metadata, in key/value pairs.'),
          ),
        ),
        metageneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the object. Required if not specified by URL parameter.'),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(v.string(), v.description('The entity, in the form user-userId.')),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              'The owner of the object. This will always be the uploader of the object.',
            ),
          ),
        ),
        retention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                  ),
                ),
                retainUntilTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A time in RFC 3339 format until which object retention protects this object.',
                  ),
                ),
              }),
            ),
            v.description('A collection of object level retention parameters.'),
          ),
        ),
        retentionExpirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this object.'))),
        size: v.optional(v.pipe(v.string(), v.description('Content-Length of the data in bytes.'))),
        softDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the object became soft-deleted in RFC 3339 format.'),
          ),
        ),
        storageClass: v.optional(v.pipe(v.string(), v.description('Storage class of the object.'))),
        temporaryHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the object in RFC 3339 format.'),
          ),
        ),
        timeDeleted: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            ),
          ),
        ),
        timeStorageClassUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            ),
          ),
        ),
      }),
    )
    .output(ObjectSchema),
  getBBucketOObjectAcl: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/o/{object}/acl',
      tags: ['objectAccessControls'],
      description: 'Retrieves ACL entries on the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ObjectAccessControlsSchema),
  postBBucketOObjectAcl: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/o/{object}/acl',
      tags: ['objectAccessControls'],
      description: 'Creates a new ACL entry on the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
            ),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#objectAccessControl'),
            v.description(
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
            ),
          ),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(ObjectAccessControlSchema),
  getBBucketOObjectAclEntity: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/o/{object}/acl/{entity}',
      tags: ['objectAccessControls'],
      description: 'Returns the ACL entry for the specified entity on the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ObjectAccessControlSchema),
  putBBucketOObjectAclEntity: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}/o/{object}/acl/{entity}',
      tags: ['objectAccessControls'],
      description: 'Updates an ACL entry on the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#objectAccessControl'),
            v.description(
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
            ),
          ),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(ObjectAccessControlSchema),
  deleteBBucketOObjectAclEntity: oc
    .route({
      method: 'DELETE',
      path: '/b/{bucket}/o/{object}/acl/{entity}',
      tags: ['objectAccessControls'],
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
  patchBBucketOObjectAclEntity: oc
    .route({
      method: 'PATCH',
      path: '/b/{bucket}/o/{object}/acl/{entity}',
      tags: ['objectAccessControls'],
      description: 'Patches an ACL entry on the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        entity: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the entity, if any.'),
          ),
        ),
        entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#objectAccessControl'),
            v.description(
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
            ),
          ),
        ),
        projectTeam: v.optional(
          v.pipe(
            v.partial(
              v.object({
                projectNumber: v.pipe(v.string(), v.description('The project number.')),
                team: v.pipe(v.string(), v.description('The team.')),
              }),
            ),
            v.description('The project team associated with the entity, if any.'),
          ),
        ),
        role: v.optional(
          v.pipe(v.string(), v.description('The access permission for the entity.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The link to this access-control entry.')),
        ),
      }),
    )
    .output(ObjectAccessControlSchema),
  getBBucketOObjectIam: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/o/{object}/iam',
      tags: ['objects'],
      description: 'Returns an IAM policy for the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(PolicySchema),
  putBBucketOObjectIam: oc
    .route({
      method: 'PUT',
      path: '/b/{bucket}/o/{object}/iam',
      tags: ['objects'],
      description: 'Updates an IAM policy for the specified object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
        bindings: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  condition: v.pipe(
                    ExprSchema,
                    v.description(
                      'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
                    ),
                  ),
                  members: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                    ),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description(
                      'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'An association between a role, which comes with a set of permissions, and members who may assume that role.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1  Entity tag for the policy.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#policy'),
            v.description(
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
            ),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The IAM policy format version.'),
          ),
        ),
      }),
    )
    .output(PolicySchema),
  getBBucketOObjectIamTestPermissions: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/o/{object}/iam/testPermissions',
      tags: ['objects'],
      description:
        'Tests a set of permissions on the given object to see which, if any, are held by the caller.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        permissions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        generation: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
  postBBucketOObjectRestore: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/o/{object}/restore',
      tags: ['objects'],
      description: 'Restores a soft-deleted object.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        object: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        copySourceAcl: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        generation: v.string(),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description('Access controls on the object.'),
          ),
        ),
        cacheControl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            ),
          ),
        ),
        componentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            ),
          ),
        ),
        contentDisposition: v.optional(
          v.pipe(v.string(), v.description('Content-Disposition of the object data.')),
        ),
        contentEncoding: v.optional(
          v.pipe(v.string(), v.description('Content-Encoding of the object data.')),
        ),
        contentLanguage: v.optional(
          v.pipe(v.string(), v.description('Content-Language of the object data.')),
        ),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            ),
          ),
        ),
        crc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        customTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('A timestamp in RFC 3339 format specified by the user for an object.'),
          ),
        ),
        customerEncryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                encryptionAlgorithm: v.pipe(v.string(), v.description('The encryption algorithm.')),
                keySha256: v.pipe(
                  v.string(),
                  v.description('SHA256 hash value of the encryption key.'),
                ),
              }),
            ),
            v.description(
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the object.'))),
        eventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            ),
          ),
        ),
        hardDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the object, including the bucket name, object name, and generation number.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#object'),
            v.description('The kind of item this is. For objects, this is always storage#object.'),
          ),
        ),
        kmsKeyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            ),
          ),
        ),
        md5Hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        mediaLink: v.optional(v.pipe(v.string(), v.description('Media download link.'))),
        metadata: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('An individual metadata entry.')),
            ),
            v.description('User-provided metadata, in key/value pairs.'),
          ),
        ),
        metageneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the object. Required if not specified by URL parameter.'),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(v.string(), v.description('The entity, in the form user-userId.')),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              'The owner of the object. This will always be the uploader of the object.',
            ),
          ),
        ),
        retention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                  ),
                ),
                retainUntilTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A time in RFC 3339 format until which object retention protects this object.',
                  ),
                ),
              }),
            ),
            v.description('A collection of object level retention parameters.'),
          ),
        ),
        retentionExpirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this object.'))),
        size: v.optional(v.pipe(v.string(), v.description('Content-Length of the data in bytes.'))),
        softDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the object became soft-deleted in RFC 3339 format.'),
          ),
        ),
        storageClass: v.optional(v.pipe(v.string(), v.description('Storage class of the object.'))),
        temporaryHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the object in RFC 3339 format.'),
          ),
        ),
        timeDeleted: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            ),
          ),
        ),
        timeStorageClassUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            ),
          ),
        ),
      }),
    )
    .output(ObjectSchema),
  getBBucketOperations: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/operations',
      tags: ['operations'],
      description: 'Lists operations that match the specified filter in the request.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema),
  getBBucketOperationsOperationId: oc
    .route({
      method: 'GET',
      path: '/b/{bucket}/operations/{operationId}',
      tags: ['operations'],
      description: 'Gets the latest state of a long-running operation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        operationId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postBBucketOperationsOperationIdCancel: oc
    .route({
      method: 'POST',
      path: '/b/{bucket}/operations/{operationId}/cancel',
      tags: ['operations'],
      description:
        'Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        bucket: v.string(),
        operationId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
  postBDestinationBucketODestinationObjectCompose: oc
    .route({
      method: 'POST',
      path: '/b/{destinationBucket}/o/{destinationObject}/compose',
      tags: ['objects'],
      description: 'Concatenates a list of existing objects into a new object in the same bucket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        destinationBucket: v.string(),
        destinationObject: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        destinationPredefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        ifGenerationMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        kmsKeyName: v.optional(v.string()),
        userProject: v.optional(v.string()),
        destination: v.optional(ObjectSchema),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#composeRequest'),
            v.description('The kind of item this is.'),
          ),
        ),
        sourceObjects: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  generation: v.pipe(
                    v.string(),
                    v.description('The generation of this object to use as the source.'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "The source object's name. All source objects must reside in the same bucket.",
                    ),
                  ),
                  objectPreconditions: v.pipe(
                    v.partial(
                      v.object({
                        ifGenerationMatch: v.pipe(
                          v.string(),
                          v.description(
                            'Only perform the composition if the generation of the source object that would be used matches this value. If this value and a generation are both specified, they must be the same value or the call will fail.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Conditions that must be met for this operation to execute.'),
                  ),
                }),
              ),
            ),
            v.description(
              'The list of source objects that will be concatenated into a single object.',
            ),
          ),
        ),
      }),
    )
    .output(ObjectSchema),
  postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject: oc
    .route({
      method: 'POST',
      path: '/b/{sourceBucket}/o/{sourceObject}/copyTo/b/{destinationBucket}/o/{destinationObject}',
      tags: ['objects'],
      description: 'Copies a source object to a destination object. Optionally overrides metadata.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        sourceBucket: v.string(),
        sourceObject: v.string(),
        destinationBucket: v.string(),
        destinationObject: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        destinationKmsKeyName: v.optional(v.string()),
        destinationPredefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        ifSourceGenerationMatch: v.optional(v.string()),
        ifSourceGenerationNotMatch: v.optional(v.string()),
        ifSourceMetagenerationMatch: v.optional(v.string()),
        ifSourceMetagenerationNotMatch: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        sourceGeneration: v.optional(v.string()),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description('Access controls on the object.'),
          ),
        ),
        bucket: v.optional(
          v.pipe(v.string(), v.description('The name of the bucket containing this object.')),
        ),
        cacheControl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            ),
          ),
        ),
        componentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            ),
          ),
        ),
        contentDisposition: v.optional(
          v.pipe(v.string(), v.description('Content-Disposition of the object data.')),
        ),
        contentEncoding: v.optional(
          v.pipe(v.string(), v.description('Content-Encoding of the object data.')),
        ),
        contentLanguage: v.optional(
          v.pipe(v.string(), v.description('Content-Language of the object data.')),
        ),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            ),
          ),
        ),
        crc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        customTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('A timestamp in RFC 3339 format specified by the user for an object.'),
          ),
        ),
        customerEncryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                encryptionAlgorithm: v.pipe(v.string(), v.description('The encryption algorithm.')),
                keySha256: v.pipe(
                  v.string(),
                  v.description('SHA256 hash value of the encryption key.'),
                ),
              }),
            ),
            v.description(
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the object.'))),
        eventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            ),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description('The content generation of this object. Used for object versioning.'),
          ),
        ),
        hardDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the object, including the bucket name, object name, and generation number.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#object'),
            v.description('The kind of item this is. For objects, this is always storage#object.'),
          ),
        ),
        kmsKeyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            ),
          ),
        ),
        md5Hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        mediaLink: v.optional(v.pipe(v.string(), v.description('Media download link.'))),
        metadata: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('An individual metadata entry.')),
            ),
            v.description('User-provided metadata, in key/value pairs.'),
          ),
        ),
        metageneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the object. Required if not specified by URL parameter.'),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(v.string(), v.description('The entity, in the form user-userId.')),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              'The owner of the object. This will always be the uploader of the object.',
            ),
          ),
        ),
        retention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                  ),
                ),
                retainUntilTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A time in RFC 3339 format until which object retention protects this object.',
                  ),
                ),
              }),
            ),
            v.description('A collection of object level retention parameters.'),
          ),
        ),
        retentionExpirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this object.'))),
        size: v.optional(v.pipe(v.string(), v.description('Content-Length of the data in bytes.'))),
        softDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the object became soft-deleted in RFC 3339 format.'),
          ),
        ),
        storageClass: v.optional(v.pipe(v.string(), v.description('Storage class of the object.'))),
        temporaryHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the object in RFC 3339 format.'),
          ),
        ),
        timeDeleted: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            ),
          ),
        ),
        timeStorageClassUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            ),
          ),
        ),
      }),
    )
    .output(ObjectSchema),
  postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject: oc
    .route({
      method: 'POST',
      path: '/b/{sourceBucket}/o/{sourceObject}/rewriteTo/b/{destinationBucket}/o/{destinationObject}',
      tags: ['objects'],
      description:
        'Rewrites a source object to a destination object. Optionally overrides metadata.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        sourceBucket: v.string(),
        sourceObject: v.string(),
        destinationBucket: v.string(),
        destinationObject: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        destinationKmsKeyName: v.optional(v.string()),
        destinationPredefinedAcl: v.optional(
          v.picklist([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        ifGenerationMatch: v.optional(v.string()),
        ifGenerationNotMatch: v.optional(v.string()),
        ifMetagenerationMatch: v.optional(v.string()),
        ifMetagenerationNotMatch: v.optional(v.string()),
        ifSourceGenerationMatch: v.optional(v.string()),
        ifSourceGenerationNotMatch: v.optional(v.string()),
        ifSourceMetagenerationMatch: v.optional(v.string()),
        ifSourceMetagenerationNotMatch: v.optional(v.string()),
        maxBytesRewrittenPerCall: v.optional(v.string()),
        projection: v.optional(v.picklist(['full', 'noAcl'])),
        rewriteToken: v.optional(v.string()),
        sourceGeneration: v.optional(v.string()),
        userProject: v.optional(v.string()),
        acl: v.optional(
          v.pipe(
            v.array(ObjectAccessControlSchema),
            v.description('Access controls on the object.'),
          ),
        ),
        bucket: v.optional(
          v.pipe(v.string(), v.description('The name of the bucket containing this object.')),
        ),
        cacheControl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            ),
          ),
        ),
        componentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            ),
          ),
        ),
        contentDisposition: v.optional(
          v.pipe(v.string(), v.description('Content-Disposition of the object data.')),
        ),
        contentEncoding: v.optional(
          v.pipe(v.string(), v.description('Content-Encoding of the object data.')),
        ),
        contentLanguage: v.optional(
          v.pipe(v.string(), v.description('Content-Language of the object data.')),
        ),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            ),
          ),
        ),
        crc32c: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        customTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('A timestamp in RFC 3339 format specified by the user for an object.'),
          ),
        ),
        customerEncryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                encryptionAlgorithm: v.pipe(v.string(), v.description('The encryption algorithm.')),
                keySha256: v.pipe(
                  v.string(),
                  v.description('SHA256 hash value of the encryption key.'),
                ),
              }),
            ),
            v.description(
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            ),
          ),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the object.'))),
        eventBasedHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            ),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.string(),
            v.description('The content generation of this object. Used for object versioning.'),
          ),
        ),
        hardDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the object, including the bucket name, object name, and generation number.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#object'),
            v.description('The kind of item this is. For objects, this is always storage#object.'),
          ),
        ),
        kmsKeyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            ),
          ),
        ),
        md5Hash: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            ),
          ),
        ),
        mediaLink: v.optional(v.pipe(v.string(), v.description('Media download link.'))),
        metadata: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('An individual metadata entry.')),
            ),
            v.description('User-provided metadata, in key/value pairs.'),
          ),
        ),
        metageneration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the object. Required if not specified by URL parameter.'),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.partial(
              v.object({
                entity: v.pipe(v.string(), v.description('The entity, in the form user-userId.')),
                entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
              }),
            ),
            v.description(
              'The owner of the object. This will always be the uploader of the object.',
            ),
          ),
        ),
        retention: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.string(),
                  v.description(
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                  ),
                ),
                retainUntilTime: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'A time in RFC 3339 format until which object retention protects this object.',
                  ),
                ),
              }),
            ),
            v.description('A collection of object level retention parameters.'),
          ),
        ),
        retentionExpirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this object.'))),
        size: v.optional(v.pipe(v.string(), v.description('Content-Length of the data in bytes.'))),
        softDeleteTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the object became soft-deleted in RFC 3339 format.'),
          ),
        ),
        storageClass: v.optional(v.pipe(v.string(), v.description('Storage class of the object.'))),
        temporaryHold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            ),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the object in RFC 3339 format.'),
          ),
        ),
        timeDeleted: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            ),
          ),
        ),
        timeStorageClassUpdated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            ),
          ),
        ),
      }),
    )
    .output(RewriteResponseSchema),
  postChannelsStop: oc
    .route({
      method: 'POST',
      path: '/channels/stop',
      tags: ['channels'],
      description: 'Stop watching resources through this channel',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'api#channel'),
            v.description(
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(v.string(), v.description('Declares a new parameter by name.')),
            ),
            v.description('Additional parameters controlling delivery channel behavior. Optional.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('The type of delivery mechanism used for this channel.'),
          ),
        ),
      }),
    ),
  getProjectsProjectIdHmacKeys: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/hmacKeys',
      tags: ['projects'],
      description: 'Retrieves a list of HMAC keys matching the criteria.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        pageToken: v.optional(v.string()),
        serviceAccountEmail: v.optional(v.string()),
        showDeletedKeys: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        userProject: v.optional(v.string()),
      }),
    )
    .output(HmacKeysMetadataSchema),
  postProjectsProjectIdHmacKeys: oc
    .route({
      method: 'POST',
      path: '/projects/{projectId}/hmacKeys',
      tags: ['projects'],
      description: 'Creates a new HMAC key for the specified service account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        serviceAccountEmail: v.string(),
        userProject: v.optional(v.string()),
      }),
    )
    .output(HmacKeySchema),
  getProjectsProjectIdHmacKeysAccessId: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/hmacKeys/{accessId}',
      tags: ['projects'],
      description: "Retrieves an HMAC key's metadata",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        accessId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(HmacKeyMetadataSchema),
  putProjectsProjectIdHmacKeysAccessId: oc
    .route({
      method: 'PUT',
      path: '/projects/{projectId}/hmacKeys/{accessId}',
      tags: ['projects'],
      description:
        'Updates the state of an HMAC key. See the HMAC Key resource descriptor for valid states.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        accessId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the HMAC key.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the HMAC key, including the Project ID and the Access ID.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'storage#hmacKeyMetadata'),
            v.description(
              'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('The link to this resource.'))),
        serviceAccountEmail: v.optional(
          v.pipe(
            v.string(),
            v.description("The email address of the key's associated service account."),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description('The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.'),
          ),
        ),
        timeCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The creation time of the HMAC key in RFC 3339 format.'),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last modification time of the HMAC key metadata in RFC 3339 format.',
            ),
          ),
        ),
      }),
    )
    .output(HmacKeyMetadataSchema),
  deleteProjectsProjectIdHmacKeysAccessId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{projectId}/hmacKeys/{accessId}',
      tags: ['projects'],
      description: 'Deletes an HMAC key.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        accessId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    ),
  getProjectsProjectIdServiceAccount: oc
    .route({
      method: 'GET',
      path: '/projects/{projectId}/serviceAccount',
      tags: ['projects'],
      description: "Get the email address of this project's Google Cloud Storage service account.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        alt: v.optional(v.literal('json')),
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
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ServiceAccountSchema),
}
