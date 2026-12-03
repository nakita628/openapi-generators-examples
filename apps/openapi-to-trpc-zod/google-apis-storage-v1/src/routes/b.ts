import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  TestIamPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bRouter = t.router({
  getB: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        project: z.string(),
        maxResults: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postB: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        project: z.string(),
        enableObjectRetention: z.boolean().exactOptional(),
        predefinedAcl: z
          .enum(['authenticatedRead', 'private', 'projectPrivate', 'publicRead', 'publicReadWrite'])
          .exactOptional(),
        predefinedDefaultObjectAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(BucketAccessControlSchema)
          .meta({ description: 'Access controls on the bucket.' })
          .exactOptional(),
        autoclass: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not Autoclass is enabled on this bucket' })
              .exactOptional(),
            terminalStorageClass: z
              .string()
              .meta({
                description:
                  'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
              })
              .exactOptional(),
            terminalStorageClassUpdateTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
              })
              .exactOptional(),
            toggleTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's Autoclass configuration." })
          .exactOptional(),
        billing: z
          .object({
            requesterPays: z
              .boolean()
              .meta({ description: 'When set to true, Requester Pays is enabled for this bucket.' })
              .exactOptional(),
          })
          .meta({ description: "The bucket's billing configuration." })
          .exactOptional(),
        cors: z
          .array(
            z.object({
              maxAgeSeconds: z
                .int32()
                .meta({
                  description:
                    'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                })
                .exactOptional(),
              method: z
                .array(z.string())
                .meta({
                  description:
                    'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                })
                .exactOptional(),
              origin: z
                .array(z.string())
                .meta({
                  description:
                    'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                })
                .exactOptional(),
              responseHeader: z
                .array(z.string())
                .meta({
                  description:
                    'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration." })
          .exactOptional(),
        customPlacementConfig: z
          .object({
            dataLocations: z
              .array(z.string())
              .meta({ description: 'The list of regional locations in which data is placed.' })
              .exactOptional(),
          })
          .meta({
            description: "The bucket's custom placement configuration for Custom Dual Regions.",
          })
          .exactOptional(),
        defaultEventBasedHold: z
          .boolean()
          .meta({
            description:
              "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
          })
          .exactOptional(),
        defaultObjectAcl: z
          .array(ObjectAccessControlSchema)
          .meta({
            description: 'Default access controls to apply to new objects when no ACL is provided.',
          })
          .exactOptional(),
        encryption: z
          .object({
            defaultKmsKeyName: z
              .string()
              .meta({
                description:
                  'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Encryption configuration for a bucket.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the bucket.' })
          .exactOptional(),
        hierarchicalNamespace: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description: 'When set to true, hierarchical namespace is enabled for this bucket.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's hierarchical namespace configuration." })
          .exactOptional(),
        iamConfiguration: z
          .object({
            bucketPolicyOnly: z
              .object({
                enabled: z
                  .boolean()
                  .meta({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  })
                  .exactOptional(),
                lockedTime: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
              })
              .exactOptional(),
            publicAccessPrevention: z
              .string()
              .meta({
                description:
                  "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
              })
              .exactOptional(),
            uniformBucketLevelAccess: z
              .object({
                enabled: z
                  .boolean()
                  .meta({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  })
                  .exactOptional(),
                lockedTime: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The bucket's uniform bucket-level access configuration." })
              .exactOptional(),
          })
          .meta({ description: "The bucket's IAM configuration." })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the bucket. For buckets, the id and name properties are the same.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#bucket')
          .meta({
            description: 'The kind of item this is. For buckets, this is always storage#bucket.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string().meta({ description: 'An individual label entry.' }))
          .meta({ description: 'User-provided labels, in key/value pairs.' })
          .exactOptional(),
        lifecycle: z
          .object({
            rule: z
              .array(
                z.object({
                  action: z
                    .object({
                      storageClass: z
                        .string()
                        .meta({
                          description:
                            'Target storage class. Required iff the type of the action is SetStorageClass.',
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The action to take.' })
                    .exactOptional(),
                  condition: z
                    .object({
                      age: z
                        .int32()
                        .meta({
                          description:
                            'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                        })
                        .exactOptional(),
                      createdBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                        })
                        .exactOptional(),
                      customTimeBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                        })
                        .exactOptional(),
                      daysSinceCustomTime: z
                        .int32()
                        .meta({
                          description:
                            'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                        })
                        .exactOptional(),
                      daysSinceNoncurrentTime: z
                        .int32()
                        .meta({
                          description:
                            "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                        })
                        .exactOptional(),
                      isLive: z
                        .boolean()
                        .meta({
                          description:
                            'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                        })
                        .exactOptional(),
                      matchesPattern: z
                        .string()
                        .meta({
                          description:
                            'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                        })
                        .exactOptional(),
                      matchesPrefix: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                        })
                        .exactOptional(),
                      matchesStorageClass: z
                        .array(z.string())
                        .meta({
                          description:
                            'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                        })
                        .exactOptional(),
                      matchesSuffix: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                        })
                        .exactOptional(),
                      noncurrentTimeBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                        })
                        .exactOptional(),
                      numNewerVersions: z
                        .int32()
                        .meta({
                          description:
                            'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The condition(s) under which the action will be taken.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's lifecycle configuration. See lifecycle management for more information.",
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
          })
          .exactOptional(),
        locationType: z
          .string()
          .meta({ description: 'The type of the bucket location.' })
          .exactOptional(),
        logging: z
          .object({
            logBucket: z
              .string()
              .meta({
                description:
                  "The destination bucket where the current bucket's logs should be placed.",
              })
              .exactOptional(),
            logObjectPrefix: z
              .string()
              .meta({ description: 'A prefix for log object names.' })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
          })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({ description: 'The metadata generation of this bucket.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the bucket.' }).exactOptional(),
        objectRetention: z
          .object({
            mode: z
              .string()
              .meta({ description: "The bucket's object retention mode. Can be Enabled." })
              .exactOptional(),
          })
          .meta({ description: "The bucket's object retention config." })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form project-owner-projectId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: "The owner of the bucket. This is always the project team's owner group.",
          })
          .exactOptional(),
        projectNumber: z
          .string()
          .meta({ description: 'The project number of the project the bucket belongs to.' })
          .exactOptional(),
        retentionPolicy: z
          .object({
            effectiveTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
              })
              .exactOptional(),
            isLocked: z
              .boolean()
              .meta({ description: 'Once locked, an object retention policy cannot be modified.' })
              .exactOptional(),
            retentionPeriod: z
              .string()
              .meta({
                description:
                  'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
          })
          .exactOptional(),
        rpo: z
          .string()
          .meta({
            description:
              'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
          })
          .exactOptional(),
        satisfiesPZS: z.boolean().meta({ description: 'Reserved for future use.' }).exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this bucket.' }).exactOptional(),
        softDeletePolicy: z
          .object({
            effectiveTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
              })
              .exactOptional(),
            retentionDurationSeconds: z
              .string()
              .meta({
                description:
                  'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({
            description:
              "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the bucket in RFC 3339 format.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The modification time of the bucket in RFC 3339 format.' })
          .exactOptional(),
        versioning: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description: 'While set to true, versioning is fully enabled for this bucket.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's versioning configuration." })
          .exactOptional(),
        website: z
          .object({
            mainPageSuffix: z
              .string()
              .meta({
                description:
                  "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
              })
              .exactOptional(),
            notFoundPage: z
              .string()
              .meta({
                description:
                  'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
          })
          .exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucket: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucket: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        predefinedAcl: z
          .enum(['authenticatedRead', 'private', 'projectPrivate', 'publicRead', 'publicReadWrite'])
          .exactOptional(),
        predefinedDefaultObjectAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(BucketAccessControlSchema)
          .meta({ description: 'Access controls on the bucket.' })
          .exactOptional(),
        autoclass: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not Autoclass is enabled on this bucket' })
              .exactOptional(),
            terminalStorageClass: z
              .string()
              .meta({
                description:
                  'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
              })
              .exactOptional(),
            terminalStorageClassUpdateTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
              })
              .exactOptional(),
            toggleTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's Autoclass configuration." })
          .exactOptional(),
        billing: z
          .object({
            requesterPays: z
              .boolean()
              .meta({ description: 'When set to true, Requester Pays is enabled for this bucket.' })
              .exactOptional(),
          })
          .meta({ description: "The bucket's billing configuration." })
          .exactOptional(),
        cors: z
          .array(
            z.object({
              maxAgeSeconds: z
                .int32()
                .meta({
                  description:
                    'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                })
                .exactOptional(),
              method: z
                .array(z.string())
                .meta({
                  description:
                    'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                })
                .exactOptional(),
              origin: z
                .array(z.string())
                .meta({
                  description:
                    'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                })
                .exactOptional(),
              responseHeader: z
                .array(z.string())
                .meta({
                  description:
                    'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration." })
          .exactOptional(),
        customPlacementConfig: z
          .object({
            dataLocations: z
              .array(z.string())
              .meta({ description: 'The list of regional locations in which data is placed.' })
              .exactOptional(),
          })
          .meta({
            description: "The bucket's custom placement configuration for Custom Dual Regions.",
          })
          .exactOptional(),
        defaultEventBasedHold: z
          .boolean()
          .meta({
            description:
              "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
          })
          .exactOptional(),
        defaultObjectAcl: z
          .array(ObjectAccessControlSchema)
          .meta({
            description: 'Default access controls to apply to new objects when no ACL is provided.',
          })
          .exactOptional(),
        encryption: z
          .object({
            defaultKmsKeyName: z
              .string()
              .meta({
                description:
                  'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Encryption configuration for a bucket.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the bucket.' })
          .exactOptional(),
        hierarchicalNamespace: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description: 'When set to true, hierarchical namespace is enabled for this bucket.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's hierarchical namespace configuration." })
          .exactOptional(),
        iamConfiguration: z
          .object({
            bucketPolicyOnly: z
              .object({
                enabled: z
                  .boolean()
                  .meta({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  })
                  .exactOptional(),
                lockedTime: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
              })
              .exactOptional(),
            publicAccessPrevention: z
              .string()
              .meta({
                description:
                  "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
              })
              .exactOptional(),
            uniformBucketLevelAccess: z
              .object({
                enabled: z
                  .boolean()
                  .meta({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  })
                  .exactOptional(),
                lockedTime: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The bucket's uniform bucket-level access configuration." })
              .exactOptional(),
          })
          .meta({ description: "The bucket's IAM configuration." })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the bucket. For buckets, the id and name properties are the same.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#bucket')
          .meta({
            description: 'The kind of item this is. For buckets, this is always storage#bucket.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string().meta({ description: 'An individual label entry.' }))
          .meta({ description: 'User-provided labels, in key/value pairs.' })
          .exactOptional(),
        lifecycle: z
          .object({
            rule: z
              .array(
                z.object({
                  action: z
                    .object({
                      storageClass: z
                        .string()
                        .meta({
                          description:
                            'Target storage class. Required iff the type of the action is SetStorageClass.',
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The action to take.' })
                    .exactOptional(),
                  condition: z
                    .object({
                      age: z
                        .int32()
                        .meta({
                          description:
                            'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                        })
                        .exactOptional(),
                      createdBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                        })
                        .exactOptional(),
                      customTimeBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                        })
                        .exactOptional(),
                      daysSinceCustomTime: z
                        .int32()
                        .meta({
                          description:
                            'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                        })
                        .exactOptional(),
                      daysSinceNoncurrentTime: z
                        .int32()
                        .meta({
                          description:
                            "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                        })
                        .exactOptional(),
                      isLive: z
                        .boolean()
                        .meta({
                          description:
                            'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                        })
                        .exactOptional(),
                      matchesPattern: z
                        .string()
                        .meta({
                          description:
                            'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                        })
                        .exactOptional(),
                      matchesPrefix: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                        })
                        .exactOptional(),
                      matchesStorageClass: z
                        .array(z.string())
                        .meta({
                          description:
                            'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                        })
                        .exactOptional(),
                      matchesSuffix: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                        })
                        .exactOptional(),
                      noncurrentTimeBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                        })
                        .exactOptional(),
                      numNewerVersions: z
                        .int32()
                        .meta({
                          description:
                            'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The condition(s) under which the action will be taken.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's lifecycle configuration. See lifecycle management for more information.",
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
          })
          .exactOptional(),
        locationType: z
          .string()
          .meta({ description: 'The type of the bucket location.' })
          .exactOptional(),
        logging: z
          .object({
            logBucket: z
              .string()
              .meta({
                description:
                  "The destination bucket where the current bucket's logs should be placed.",
              })
              .exactOptional(),
            logObjectPrefix: z
              .string()
              .meta({ description: 'A prefix for log object names.' })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
          })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({ description: 'The metadata generation of this bucket.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the bucket.' }).exactOptional(),
        objectRetention: z
          .object({
            mode: z
              .string()
              .meta({ description: "The bucket's object retention mode. Can be Enabled." })
              .exactOptional(),
          })
          .meta({ description: "The bucket's object retention config." })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form project-owner-projectId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: "The owner of the bucket. This is always the project team's owner group.",
          })
          .exactOptional(),
        projectNumber: z
          .string()
          .meta({ description: 'The project number of the project the bucket belongs to.' })
          .exactOptional(),
        retentionPolicy: z
          .object({
            effectiveTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
              })
              .exactOptional(),
            isLocked: z
              .boolean()
              .meta({ description: 'Once locked, an object retention policy cannot be modified.' })
              .exactOptional(),
            retentionPeriod: z
              .string()
              .meta({
                description:
                  'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
          })
          .exactOptional(),
        rpo: z
          .string()
          .meta({
            description:
              'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
          })
          .exactOptional(),
        satisfiesPZS: z.boolean().meta({ description: 'Reserved for future use.' }).exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this bucket.' }).exactOptional(),
        softDeletePolicy: z
          .object({
            effectiveTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
              })
              .exactOptional(),
            retentionDurationSeconds: z
              .string()
              .meta({
                description:
                  'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({
            description:
              "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the bucket in RFC 3339 format.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The modification time of the bucket in RFC 3339 format.' })
          .exactOptional(),
        versioning: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description: 'While set to true, versioning is fully enabled for this bucket.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's versioning configuration." })
          .exactOptional(),
        website: z
          .object({
            mainPageSuffix: z
              .string()
              .meta({
                description:
                  "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
              })
              .exactOptional(),
            notFoundPage: z
              .string()
              .meta({
                description:
                  'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
          })
          .exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucket: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucket: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        predefinedAcl: z
          .enum(['authenticatedRead', 'private', 'projectPrivate', 'publicRead', 'publicReadWrite'])
          .exactOptional(),
        predefinedDefaultObjectAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(BucketAccessControlSchema)
          .meta({ description: 'Access controls on the bucket.' })
          .exactOptional(),
        autoclass: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not Autoclass is enabled on this bucket' })
              .exactOptional(),
            terminalStorageClass: z
              .string()
              .meta({
                description:
                  'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
              })
              .exactOptional(),
            terminalStorageClassUpdateTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
              })
              .exactOptional(),
            toggleTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's Autoclass configuration." })
          .exactOptional(),
        billing: z
          .object({
            requesterPays: z
              .boolean()
              .meta({ description: 'When set to true, Requester Pays is enabled for this bucket.' })
              .exactOptional(),
          })
          .meta({ description: "The bucket's billing configuration." })
          .exactOptional(),
        cors: z
          .array(
            z.object({
              maxAgeSeconds: z
                .int32()
                .meta({
                  description:
                    'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                })
                .exactOptional(),
              method: z
                .array(z.string())
                .meta({
                  description:
                    'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                })
                .exactOptional(),
              origin: z
                .array(z.string())
                .meta({
                  description:
                    'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                })
                .exactOptional(),
              responseHeader: z
                .array(z.string())
                .meta({
                  description:
                    'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration." })
          .exactOptional(),
        customPlacementConfig: z
          .object({
            dataLocations: z
              .array(z.string())
              .meta({ description: 'The list of regional locations in which data is placed.' })
              .exactOptional(),
          })
          .meta({
            description: "The bucket's custom placement configuration for Custom Dual Regions.",
          })
          .exactOptional(),
        defaultEventBasedHold: z
          .boolean()
          .meta({
            description:
              "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
          })
          .exactOptional(),
        defaultObjectAcl: z
          .array(ObjectAccessControlSchema)
          .meta({
            description: 'Default access controls to apply to new objects when no ACL is provided.',
          })
          .exactOptional(),
        encryption: z
          .object({
            defaultKmsKeyName: z
              .string()
              .meta({
                description:
                  'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Encryption configuration for a bucket.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the bucket.' })
          .exactOptional(),
        hierarchicalNamespace: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description: 'When set to true, hierarchical namespace is enabled for this bucket.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's hierarchical namespace configuration." })
          .exactOptional(),
        iamConfiguration: z
          .object({
            bucketPolicyOnly: z
              .object({
                enabled: z
                  .boolean()
                  .meta({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  })
                  .exactOptional(),
                lockedTime: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
              })
              .exactOptional(),
            publicAccessPrevention: z
              .string()
              .meta({
                description:
                  "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
              })
              .exactOptional(),
            uniformBucketLevelAccess: z
              .object({
                enabled: z
                  .boolean()
                  .meta({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  })
                  .exactOptional(),
                lockedTime: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The bucket's uniform bucket-level access configuration." })
              .exactOptional(),
          })
          .meta({ description: "The bucket's IAM configuration." })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the bucket. For buckets, the id and name properties are the same.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#bucket')
          .meta({
            description: 'The kind of item this is. For buckets, this is always storage#bucket.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string().meta({ description: 'An individual label entry.' }))
          .meta({ description: 'User-provided labels, in key/value pairs.' })
          .exactOptional(),
        lifecycle: z
          .object({
            rule: z
              .array(
                z.object({
                  action: z
                    .object({
                      storageClass: z
                        .string()
                        .meta({
                          description:
                            'Target storage class. Required iff the type of the action is SetStorageClass.',
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The action to take.' })
                    .exactOptional(),
                  condition: z
                    .object({
                      age: z
                        .int32()
                        .meta({
                          description:
                            'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                        })
                        .exactOptional(),
                      createdBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                        })
                        .exactOptional(),
                      customTimeBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                        })
                        .exactOptional(),
                      daysSinceCustomTime: z
                        .int32()
                        .meta({
                          description:
                            'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                        })
                        .exactOptional(),
                      daysSinceNoncurrentTime: z
                        .int32()
                        .meta({
                          description:
                            "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                        })
                        .exactOptional(),
                      isLive: z
                        .boolean()
                        .meta({
                          description:
                            'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                        })
                        .exactOptional(),
                      matchesPattern: z
                        .string()
                        .meta({
                          description:
                            'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                        })
                        .exactOptional(),
                      matchesPrefix: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                        })
                        .exactOptional(),
                      matchesStorageClass: z
                        .array(z.string())
                        .meta({
                          description:
                            'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                        })
                        .exactOptional(),
                      matchesSuffix: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                        })
                        .exactOptional(),
                      noncurrentTimeBefore: z.iso
                        .date()
                        .meta({
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                        })
                        .exactOptional(),
                      numNewerVersions: z
                        .int32()
                        .meta({
                          description:
                            'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The condition(s) under which the action will be taken.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's lifecycle configuration. See lifecycle management for more information.",
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
          })
          .exactOptional(),
        locationType: z
          .string()
          .meta({ description: 'The type of the bucket location.' })
          .exactOptional(),
        logging: z
          .object({
            logBucket: z
              .string()
              .meta({
                description:
                  "The destination bucket where the current bucket's logs should be placed.",
              })
              .exactOptional(),
            logObjectPrefix: z
              .string()
              .meta({ description: 'A prefix for log object names.' })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
          })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({ description: 'The metadata generation of this bucket.' })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the bucket.' }).exactOptional(),
        objectRetention: z
          .object({
            mode: z
              .string()
              .meta({ description: "The bucket's object retention mode. Can be Enabled." })
              .exactOptional(),
          })
          .meta({ description: "The bucket's object retention config." })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form project-owner-projectId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: "The owner of the bucket. This is always the project team's owner group.",
          })
          .exactOptional(),
        projectNumber: z
          .string()
          .meta({ description: 'The project number of the project the bucket belongs to.' })
          .exactOptional(),
        retentionPolicy: z
          .object({
            effectiveTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
              })
              .exactOptional(),
            isLocked: z
              .boolean()
              .meta({ description: 'Once locked, an object retention policy cannot be modified.' })
              .exactOptional(),
            retentionPeriod: z
              .string()
              .meta({
                description:
                  'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
          })
          .exactOptional(),
        rpo: z
          .string()
          .meta({
            description:
              'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
          })
          .exactOptional(),
        satisfiesPZS: z.boolean().meta({ description: 'Reserved for future use.' }).exactOptional(),
        selfLink: z.string().meta({ description: 'The URI of this bucket.' }).exactOptional(),
        softDeletePolicy: z
          .object({
            effectiveTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
              })
              .exactOptional(),
            retentionDurationSeconds: z
              .string()
              .meta({
                description:
                  'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({
            description:
              "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the bucket in RFC 3339 format.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The modification time of the bucket in RFC 3339 format.' })
          .exactOptional(),
        versioning: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description: 'While set to true, versioning is fully enabled for this bucket.',
              })
              .exactOptional(),
          })
          .meta({ description: "The bucket's versioning configuration." })
          .exactOptional(),
        website: z
          .object({
            mainPageSuffix: z
              .string()
              .meta({
                description:
                  "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
              })
              .exactOptional(),
            notFoundPage: z
              .string()
              .meta({
                description:
                  'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
          })
          .exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAcl: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(BucketAccessControlsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAcl: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entity: z
          .string()
          .meta({
            description:
              'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
          })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#bucketAccessControl')
          .meta({
            description:
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
          })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(BucketAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(BucketAccessControlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#bucketAccessControl')
          .meta({
            description:
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
          })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(BucketAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#bucketAccessControl')
          .meta({
            description:
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
          })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(BucketAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAnywhereCaches: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        pageSize: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AnywhereCachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCaches: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        admissionPolicy: z
          .string()
          .meta({ description: 'The cache-level entry admission policy.' })
          .exactOptional(),
        anywhereCacheId: z
          .string()
          .meta({ description: 'The ID of the Anywhere cache instance.' })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the cache instance in RFC 3339 format.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#anywhereCache')
          .meta({
            description:
              'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
          })
          .exactOptional(),
        pendingUpdate: z
          .boolean()
          .meta({
            description: 'True if the cache instance has an active Update long-running operation.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this cache instance.' })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'The current state of the cache instance.' })
          .exactOptional(),
        ttl: z
          .string()
          .meta({ description: 'The TTL of all cache entries in whole seconds. e.g., "7200s". ' })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The modification time of the cache instance metadata in RFC 3339 format.',
          })
          .exactOptional(),
        zone: z
          .string()
          .meta({
            description:
              'The zone in which the cache instance is running. For example, us-central1-a.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAnywhereCachesAnywhereCacheId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        anywhereCacheId: z.string(),
      }),
    )
    .output(AnywhereCacheSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketAnywhereCachesAnywhereCacheId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        anywhereCacheId: z.string(),
        admissionPolicy: z
          .string()
          .meta({ description: 'The cache-level entry admission policy.' })
          .exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the cache instance in RFC 3339 format.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#anywhereCache')
          .meta({
            description:
              'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
          })
          .exactOptional(),
        pendingUpdate: z
          .boolean()
          .meta({
            description: 'True if the cache instance has an active Update long-running operation.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this cache instance.' })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'The current state of the cache instance.' })
          .exactOptional(),
        ttl: z
          .string()
          .meta({ description: 'The TTL of all cache entries in whole seconds. e.g., "7200s". ' })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The modification time of the cache instance metadata in RFC 3339 format.',
          })
          .exactOptional(),
        zone: z
          .string()
          .meta({
            description:
              'The zone in which the cache instance is running. For example, us-central1-a.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdDisable: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        anywhereCacheId: z.string(),
      }),
    )
    .output(AnywhereCacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdPause: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        anywhereCacheId: z.string(),
      }),
    )
    .output(AnywhereCacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdResume: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        anywhereCacheId: z.string(),
      }),
    )
    .output(AnywhereCacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketDefaultObjectAcl: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(ObjectAccessControlsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketDefaultObjectAcl: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entity: z
          .string()
          .meta({
            description:
              'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
          })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        generation: z
          .string()
          .meta({ description: 'The content generation of the object, if applied to an object.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#objectAccessControl')
          .meta({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          })
          .exactOptional(),
        object: z
          .string()
          .meta({ description: 'The name of the object, if applied to an object.' })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketDefaultObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketDefaultObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        generation: z
          .string()
          .meta({ description: 'The content generation of the object, if applied to an object.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#objectAccessControl')
          .meta({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          })
          .exactOptional(),
        object: z
          .string()
          .meta({ description: 'The name of the object, if applied to an object.' })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketDefaultObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketDefaultObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        entity: z.string(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        generation: z
          .string()
          .meta({ description: 'The content generation of the object, if applied to an object.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#objectAccessControl')
          .meta({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          })
          .exactOptional(),
        object: z
          .string()
          .meta({ description: 'The name of the object, if applied to an object.' })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketFolders: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        delimiter: z.string().exactOptional(),
        endOffset: z.string().exactOptional(),
        pageSize: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        startOffset: z.string().exactOptional(),
      }),
    )
    .output(FoldersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketFolders: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        recursive: z.boolean().exactOptional(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the folder in RFC 3339 format.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID of the folder, including the bucket name, folder name.' })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#folder')
          .meta({
            description: 'The kind of item this is. For folders, this is always storage#folder.',
          })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({
            description:
              'The version of the metadata for this folder. Used for preconditions and for detecting changes in metadata.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the folder. Required if not specified by URL parameter.',
          })
          .exactOptional(),
        pendingRenameInfo: z
          .object({
            operationId: z
              .string()
              .meta({ description: 'The ID of the rename folder operation.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Only present if the folder is part of an ongoing rename folder operation. Contains information which can be used to query the operation status.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The link to this folder.' }).exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The modification time of the folder metadata in RFC 3339 format.' })
          .exactOptional(),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketFoldersFolder: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        folder: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketFoldersFolder: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        folder: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketFoldersSourceFolderRenameToFoldersDestinationFolder: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        sourceFolder: z.string(),
        destinationFolder: z.string(),
        ifSourceMetagenerationMatch: z.string().exactOptional(),
        ifSourceMetagenerationNotMatch: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketIam: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        optionsRequestedPolicyVersion: z.int().min(1).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketIam: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        userProject: z.string().exactOptional(),
        bindings: z
          .array(
            z.object({
              condition: ExprSchema.meta({
                description:
                  'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
              }).exactOptional(),
              members: z
                .array(z.string())
                .meta({
                  description:
                    'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description:
                    'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An association between a role, which comes with a set of permissions, and members who may assume that role.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1  Entity tag for the policy.' })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#policy')
          .meta({
            description:
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
          })
          .exactOptional(),
        version: z.int32().meta({ description: 'The IAM policy format version.' }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketIamTestPermissions: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        permissions: z.array(z.string()),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketLockRetentionPolicy: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        ifMetagenerationMatch: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFolders: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        pageSize: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
      }),
    )
    .output(ManagedFoldersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketManagedFolders: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        createTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the managed folder in RFC 3339 format.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the managed folder, including the bucket name and managed folder name.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#managedFolder')
          .meta({
            description:
              'The kind of item this is. For managed folders, this is always storage#managedFolder.',
          })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({
            description:
              'The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the managed folder. Required if not specified by URL parameter.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this managed folder.' })
          .exactOptional(),
        updateTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The last update time of the managed folder metadata in RFC 3339 format.',
          })
          .exactOptional(),
      }),
    )
    .output(ManagedFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolder: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        managedFolder: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    )
    .output(ManagedFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketManagedFoldersManagedFolder: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        managedFolder: z.string(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolderIam: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        managedFolder: z.string(),
        optionsRequestedPolicyVersion: z.int().min(1).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketManagedFoldersManagedFolderIam: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        managedFolder: z.string(),
        userProject: z.string().exactOptional(),
        bindings: z
          .array(
            z.object({
              condition: ExprSchema.meta({
                description:
                  'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
              }).exactOptional(),
              members: z
                .array(z.string())
                .meta({
                  description:
                    'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description:
                    'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An association between a role, which comes with a set of permissions, and members who may assume that role.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1  Entity tag for the policy.' })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#policy')
          .meta({
            description:
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
          })
          .exactOptional(),
        version: z.int32().meta({ description: 'The IAM policy format version.' }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolderIamTestPermissions: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        managedFolder: z.string(),
        permissions: z.array(z.string()),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketNotificationConfigs: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(NotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketNotificationConfigs: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        userProject: z.string().exactOptional(),
        custom_attributes: z
          .record(z.string(), z.string())
          .meta({
            description:
              'An optional list of additional attributes to attach to each Cloud PubSub message published for this notification subscription.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for this subscription notification.' })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .meta({
            description:
              'If present, only send notifications about listed event types. If empty, sent notifications for all event types.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the notification.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#notification')
          .meta({
            description:
              'The kind of item this is. For notifications, this is always storage#notification.',
          })
          .exactOptional(),
        object_name_prefix: z
          .string()
          .meta({
            description:
              'If present, only apply this notification configuration to object names that begin with this prefix.',
          })
          .exactOptional(),
        payload_format: z
          .string()
          .default('JSON_API_V1')
          .meta({ description: 'The desired content of the Payload.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The canonical URL of this notification.' })
          .exactOptional(),
        topic: z
          .string()
          .meta({
            description:
              "The Cloud PubSub topic to which this subscription publishes. Formatted as: '//pubsub.googleapis.com/projects/{project-identifier}/topics/{my-topic}'",
          })
          .exactOptional(),
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketNotificationConfigsNotification: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        notification: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketNotificationConfigsNotification: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        notification: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketO: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        delimiter: z.string().exactOptional(),
        endOffset: z.string().exactOptional(),
        includeFoldersAsPrefixes: z.boolean().exactOptional(),
        includeTrailingDelimiter: z.boolean().exactOptional(),
        matchGlob: z.string().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        softDeleted: z.boolean().exactOptional(),
        startOffset: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        versions: z.boolean().exactOptional(),
      }),
    )
    .output(ObjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketO: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        contentEncoding: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        kmsKeyName: z.string().exactOptional(),
        name: z.string().exactOptional(),
        predefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOBulkRestore: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        allowOverwrite: z
          .boolean()
          .meta({
            description:
              'If false (default), the restore will not overwrite live objects with the same name at the destination. This means some deleted objects may be skipped. If true, live objects will be overwritten resulting in a noncurrent object (if versioning is enabled). If versioning is not enabled, overwriting the object will result in a soft-deleted object. In either case, if a noncurrent object already exists with the same name, a live version can be written without issue.',
          })
          .exactOptional(),
        copySourceAcl: z
          .boolean()
          .meta({
            description:
              "If true, copies the source object's ACL; otherwise, uses the bucket's default object ACL. The default is false.",
          })
          .exactOptional(),
        matchGlobs: z
          .array(z.string())
          .meta({
            description:
              'Restores only the objects matching any of the specified glob(s). If this parameter is not specified, all objects will be restored within the specified time range.',
          })
          .exactOptional(),
        softDeletedAfterTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Restores only the objects that were soft-deleted after this time.',
          })
          .exactOptional(),
        softDeletedBeforeTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Restores only the objects that were soft-deleted before this time.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOWatch: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        delimiter: z.string().exactOptional(),
        endOffset: z.string().exactOptional(),
        includeTrailingDelimiter: z.boolean().exactOptional(),
        maxResults: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        startOffset: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        versions: z.boolean().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string().meta({ description: 'Declares a new parameter by name.' }))
          .meta({
            description: 'Additional parameters controlling delivery channel behavior. Optional.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of delivery mechanism used for this channel.' })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObject: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        softDeleted: z.boolean().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObject: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        overrideUnlockedRetention: z.boolean().exactOptional(),
        predefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(ObjectAccessControlSchema)
          .meta({ description: 'Access controls on the object.' })
          .exactOptional(),
        cacheControl: z
          .string()
          .meta({
            description:
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
          })
          .exactOptional(),
        componentCount: z
          .int32()
          .meta({
            description:
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
          })
          .exactOptional(),
        contentDisposition: z
          .string()
          .meta({ description: 'Content-Disposition of the object data.' })
          .exactOptional(),
        contentEncoding: z
          .string()
          .meta({ description: 'Content-Encoding of the object data.' })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Content-Language of the object data.' })
          .exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
          })
          .exactOptional(),
        crc32c: z
          .string()
          .meta({
            description:
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        customTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in RFC 3339 format specified by the user for an object.',
          })
          .exactOptional(),
        customerEncryption: z
          .object({
            encryptionAlgorithm: z
              .string()
              .meta({ description: 'The encryption algorithm.' })
              .exactOptional(),
            keySha256: z
              .string()
              .meta({ description: 'SHA256 hash value of the encryption key.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the object.' })
          .exactOptional(),
        eventBasedHold: z
          .boolean()
          .meta({
            description:
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
          })
          .exactOptional(),
        hardDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the object, including the bucket name, object name, and generation number.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#object')
          .meta({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          })
          .exactOptional(),
        kmsKeyName: z
          .string()
          .meta({
            description:
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
          })
          .exactOptional(),
        md5Hash: z
          .string()
          .meta({
            description:
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        mediaLink: z.string().meta({ description: 'Media download link.' }).exactOptional(),
        metadata: z
          .record(z.string(), z.string().meta({ description: 'An individual metadata entry.' }))
          .meta({ description: 'User-provided metadata, in key/value pairs.' })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({
            description:
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the object. Required if not specified by URL parameter.',
          })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form user-userId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: 'The owner of the object. This will always be the uploader of the object.',
          })
          .exactOptional(),
        retention: z
          .object({
            mode: z
              .string()
              .meta({
                description: "The bucket's object retention mode, can only be Unlocked or Locked.",
              })
              .exactOptional(),
            retainUntilTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A time in RFC 3339 format until which object retention protects this object.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A collection of object level retention parameters.' })
          .exactOptional(),
        retentionExpirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The link to this object.' }).exactOptional(),
        size: z
          .string()
          .meta({ description: 'Content-Length of the data in bytes.' })
          .exactOptional(),
        softDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the object became soft-deleted in RFC 3339 format.',
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({ description: 'Storage class of the object.' })
          .exactOptional(),
        temporaryHold: z
          .boolean()
          .meta({
            description:
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the object in RFC 3339 format.' })
          .exactOptional(),
        timeDeleted: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
          })
          .exactOptional(),
        timeStorageClassUpdated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
          })
          .exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketOObject: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketOObject: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        overrideUnlockedRetention: z.boolean().exactOptional(),
        predefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(ObjectAccessControlSchema)
          .meta({ description: 'Access controls on the object.' })
          .exactOptional(),
        cacheControl: z
          .string()
          .meta({
            description:
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
          })
          .exactOptional(),
        componentCount: z
          .int32()
          .meta({
            description:
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
          })
          .exactOptional(),
        contentDisposition: z
          .string()
          .meta({ description: 'Content-Disposition of the object data.' })
          .exactOptional(),
        contentEncoding: z
          .string()
          .meta({ description: 'Content-Encoding of the object data.' })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Content-Language of the object data.' })
          .exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
          })
          .exactOptional(),
        crc32c: z
          .string()
          .meta({
            description:
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        customTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in RFC 3339 format specified by the user for an object.',
          })
          .exactOptional(),
        customerEncryption: z
          .object({
            encryptionAlgorithm: z
              .string()
              .meta({ description: 'The encryption algorithm.' })
              .exactOptional(),
            keySha256: z
              .string()
              .meta({ description: 'SHA256 hash value of the encryption key.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the object.' })
          .exactOptional(),
        eventBasedHold: z
          .boolean()
          .meta({
            description:
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
          })
          .exactOptional(),
        hardDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the object, including the bucket name, object name, and generation number.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#object')
          .meta({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          })
          .exactOptional(),
        kmsKeyName: z
          .string()
          .meta({
            description:
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
          })
          .exactOptional(),
        md5Hash: z
          .string()
          .meta({
            description:
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        mediaLink: z.string().meta({ description: 'Media download link.' }).exactOptional(),
        metadata: z
          .record(z.string(), z.string().meta({ description: 'An individual metadata entry.' }))
          .meta({ description: 'User-provided metadata, in key/value pairs.' })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({
            description:
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the object. Required if not specified by URL parameter.',
          })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form user-userId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: 'The owner of the object. This will always be the uploader of the object.',
          })
          .exactOptional(),
        retention: z
          .object({
            mode: z
              .string()
              .meta({
                description: "The bucket's object retention mode, can only be Unlocked or Locked.",
              })
              .exactOptional(),
            retainUntilTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A time in RFC 3339 format until which object retention protects this object.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A collection of object level retention parameters.' })
          .exactOptional(),
        retentionExpirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The link to this object.' }).exactOptional(),
        size: z
          .string()
          .meta({ description: 'Content-Length of the data in bytes.' })
          .exactOptional(),
        softDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the object became soft-deleted in RFC 3339 format.',
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({ description: 'Storage class of the object.' })
          .exactOptional(),
        temporaryHold: z
          .boolean()
          .meta({
            description:
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the object in RFC 3339 format.' })
          .exactOptional(),
        timeDeleted: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
          })
          .exactOptional(),
        timeStorageClassUpdated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
          })
          .exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectAcl: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(ObjectAccessControlsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOObjectAcl: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entity: z
          .string()
          .meta({
            description:
              'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
          })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#objectAccessControl')
          .meta({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        entity: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        entity: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#objectAccessControl')
          .meta({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketOObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        entity: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketOObjectAclEntity: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        entity: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain associated with the entity, if any.' })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email address associated with the entity, if any.' })
          .exactOptional(),
        entityId: z
          .string()
          .meta({ description: 'The ID for the entity, if any.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the access-control entry.' })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the access-control entry.' }).exactOptional(),
        kind: z
          .string()
          .default('storage#objectAccessControl')
          .meta({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          })
          .exactOptional(),
        projectTeam: z
          .object({
            projectNumber: z.string().meta({ description: 'The project number.' }).exactOptional(),
            team: z.string().meta({ description: 'The team.' }).exactOptional(),
          })
          .meta({ description: 'The project team associated with the entity, if any.' })
          .exactOptional(),
        role: z
          .string()
          .meta({ description: 'The access permission for the entity.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The link to this access-control entry.' })
          .exactOptional(),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectIam: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObjectIam: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        bindings: z
          .array(
            z.object({
              condition: ExprSchema.meta({
                description:
                  'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
              }).exactOptional(),
              members: z
                .array(z.string())
                .meta({
                  description:
                    'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description:
                    'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An association between a role, which comes with a set of permissions, and members who may assume that role.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1  Entity tag for the policy.' })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#policy')
          .meta({
            description:
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
          })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
          })
          .exactOptional(),
        version: z.int32().meta({ description: 'The IAM policy format version.' }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectIamTestPermissions: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        permissions: z.array(z.string()),
        generation: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOObjectRestore: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        object: z.string(),
        copySourceAcl: z.boolean().exactOptional(),
        generation: z.string(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(ObjectAccessControlSchema)
          .meta({ description: 'Access controls on the object.' })
          .exactOptional(),
        cacheControl: z
          .string()
          .meta({
            description:
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
          })
          .exactOptional(),
        componentCount: z
          .int32()
          .meta({
            description:
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
          })
          .exactOptional(),
        contentDisposition: z
          .string()
          .meta({ description: 'Content-Disposition of the object data.' })
          .exactOptional(),
        contentEncoding: z
          .string()
          .meta({ description: 'Content-Encoding of the object data.' })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Content-Language of the object data.' })
          .exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
          })
          .exactOptional(),
        crc32c: z
          .string()
          .meta({
            description:
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        customTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in RFC 3339 format specified by the user for an object.',
          })
          .exactOptional(),
        customerEncryption: z
          .object({
            encryptionAlgorithm: z
              .string()
              .meta({ description: 'The encryption algorithm.' })
              .exactOptional(),
            keySha256: z
              .string()
              .meta({ description: 'SHA256 hash value of the encryption key.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the object.' })
          .exactOptional(),
        eventBasedHold: z
          .boolean()
          .meta({
            description:
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
          })
          .exactOptional(),
        hardDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the object, including the bucket name, object name, and generation number.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#object')
          .meta({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          })
          .exactOptional(),
        kmsKeyName: z
          .string()
          .meta({
            description:
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
          })
          .exactOptional(),
        md5Hash: z
          .string()
          .meta({
            description:
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        mediaLink: z.string().meta({ description: 'Media download link.' }).exactOptional(),
        metadata: z
          .record(z.string(), z.string().meta({ description: 'An individual metadata entry.' }))
          .meta({ description: 'User-provided metadata, in key/value pairs.' })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({
            description:
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the object. Required if not specified by URL parameter.',
          })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form user-userId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: 'The owner of the object. This will always be the uploader of the object.',
          })
          .exactOptional(),
        retention: z
          .object({
            mode: z
              .string()
              .meta({
                description: "The bucket's object retention mode, can only be Unlocked or Locked.",
              })
              .exactOptional(),
            retainUntilTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A time in RFC 3339 format until which object retention protects this object.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A collection of object level retention parameters.' })
          .exactOptional(),
        retentionExpirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The link to this object.' }).exactOptional(),
        size: z
          .string()
          .meta({ description: 'Content-Length of the data in bytes.' })
          .exactOptional(),
        softDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the object became soft-deleted in RFC 3339 format.',
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({ description: 'Storage class of the object.' })
          .exactOptional(),
        temporaryHold: z
          .boolean()
          .meta({
            description:
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the object in RFC 3339 format.' })
          .exactOptional(),
        timeDeleted: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
          })
          .exactOptional(),
        timeStorageClassUpdated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
          })
          .exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOperations: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOperationsOperationId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        operationId: z.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOperationsOperationIdCancel: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        bucket: z.string(),
        operationId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBDestinationBucketODestinationObjectCompose: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        destinationBucket: z.string(),
        destinationObject: z.string(),
        destinationPredefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        kmsKeyName: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        destination: ObjectSchema.meta({
          description: 'Properties of the resulting object.',
        }).exactOptional(),
        kind: z
          .string()
          .default('storage#composeRequest')
          .meta({ description: 'The kind of item this is.' })
          .exactOptional(),
        sourceObjects: z
          .array(
            z.object({
              generation: z
                .string()
                .meta({ description: 'The generation of this object to use as the source.' })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The source object's name. All source objects must reside in the same bucket.",
                })
                .exactOptional(),
              objectPreconditions: z
                .object({
                  ifGenerationMatch: z
                    .string()
                    .meta({
                      description:
                        'Only perform the composition if the generation of the source object that would be used matches this value. If this value and a generation are both specified, they must be the same value or the call will fail.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Conditions that must be met for this operation to execute.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The list of source objects that will be concatenated into a single object.',
          })
          .exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        sourceBucket: z.string(),
        sourceObject: z.string(),
        destinationBucket: z.string(),
        destinationObject: z.string(),
        destinationKmsKeyName: z.string().exactOptional(),
        destinationPredefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        ifSourceGenerationMatch: z.string().exactOptional(),
        ifSourceGenerationNotMatch: z.string().exactOptional(),
        ifSourceMetagenerationMatch: z.string().exactOptional(),
        ifSourceMetagenerationNotMatch: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        sourceGeneration: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(ObjectAccessControlSchema)
          .meta({ description: 'Access controls on the object.' })
          .exactOptional(),
        bucket: z
          .string()
          .meta({ description: 'The name of the bucket containing this object.' })
          .exactOptional(),
        cacheControl: z
          .string()
          .meta({
            description:
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
          })
          .exactOptional(),
        componentCount: z
          .int32()
          .meta({
            description:
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
          })
          .exactOptional(),
        contentDisposition: z
          .string()
          .meta({ description: 'Content-Disposition of the object data.' })
          .exactOptional(),
        contentEncoding: z
          .string()
          .meta({ description: 'Content-Encoding of the object data.' })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Content-Language of the object data.' })
          .exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
          })
          .exactOptional(),
        crc32c: z
          .string()
          .meta({
            description:
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        customTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in RFC 3339 format specified by the user for an object.',
          })
          .exactOptional(),
        customerEncryption: z
          .object({
            encryptionAlgorithm: z
              .string()
              .meta({ description: 'The encryption algorithm.' })
              .exactOptional(),
            keySha256: z
              .string()
              .meta({ description: 'SHA256 hash value of the encryption key.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the object.' })
          .exactOptional(),
        eventBasedHold: z
          .boolean()
          .meta({
            description:
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
          })
          .exactOptional(),
        generation: z
          .string()
          .meta({
            description: 'The content generation of this object. Used for object versioning.',
          })
          .exactOptional(),
        hardDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the object, including the bucket name, object name, and generation number.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#object')
          .meta({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          })
          .exactOptional(),
        kmsKeyName: z
          .string()
          .meta({
            description:
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
          })
          .exactOptional(),
        md5Hash: z
          .string()
          .meta({
            description:
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        mediaLink: z.string().meta({ description: 'Media download link.' }).exactOptional(),
        metadata: z
          .record(z.string(), z.string().meta({ description: 'An individual metadata entry.' }))
          .meta({ description: 'User-provided metadata, in key/value pairs.' })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({
            description:
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the object. Required if not specified by URL parameter.',
          })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form user-userId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: 'The owner of the object. This will always be the uploader of the object.',
          })
          .exactOptional(),
        retention: z
          .object({
            mode: z
              .string()
              .meta({
                description: "The bucket's object retention mode, can only be Unlocked or Locked.",
              })
              .exactOptional(),
            retainUntilTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A time in RFC 3339 format until which object retention protects this object.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A collection of object level retention parameters.' })
          .exactOptional(),
        retentionExpirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The link to this object.' }).exactOptional(),
        size: z
          .string()
          .meta({ description: 'Content-Length of the data in bytes.' })
          .exactOptional(),
        softDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the object became soft-deleted in RFC 3339 format.',
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({ description: 'Storage class of the object.' })
          .exactOptional(),
        temporaryHold: z
          .boolean()
          .meta({
            description:
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the object in RFC 3339 format.' })
          .exactOptional(),
        timeDeleted: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
          })
          .exactOptional(),
        timeStorageClassUpdated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
          })
          .exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        sourceBucket: z.string(),
        sourceObject: z.string(),
        destinationBucket: z.string(),
        destinationObject: z.string(),
        destinationKmsKeyName: z.string().exactOptional(),
        destinationPredefinedAcl: z
          .enum([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ])
          .exactOptional(),
        ifGenerationMatch: z.string().exactOptional(),
        ifGenerationNotMatch: z.string().exactOptional(),
        ifMetagenerationMatch: z.string().exactOptional(),
        ifMetagenerationNotMatch: z.string().exactOptional(),
        ifSourceGenerationMatch: z.string().exactOptional(),
        ifSourceGenerationNotMatch: z.string().exactOptional(),
        ifSourceMetagenerationMatch: z.string().exactOptional(),
        ifSourceMetagenerationNotMatch: z.string().exactOptional(),
        maxBytesRewrittenPerCall: z.string().exactOptional(),
        projection: z.enum(['full', 'noAcl']).exactOptional(),
        rewriteToken: z.string().exactOptional(),
        sourceGeneration: z.string().exactOptional(),
        userProject: z.string().exactOptional(),
        acl: z
          .array(ObjectAccessControlSchema)
          .meta({ description: 'Access controls on the object.' })
          .exactOptional(),
        bucket: z
          .string()
          .meta({ description: 'The name of the bucket containing this object.' })
          .exactOptional(),
        cacheControl: z
          .string()
          .meta({
            description:
              'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
          })
          .exactOptional(),
        componentCount: z
          .int32()
          .meta({
            description:
              'Number of underlying components that make up this object. Components are accumulated by compose operations.',
          })
          .exactOptional(),
        contentDisposition: z
          .string()
          .meta({ description: 'Content-Disposition of the object data.' })
          .exactOptional(),
        contentEncoding: z
          .string()
          .meta({ description: 'Content-Encoding of the object data.' })
          .exactOptional(),
        contentLanguage: z
          .string()
          .meta({ description: 'Content-Language of the object data.' })
          .exactOptional(),
        contentType: z
          .string()
          .meta({
            description:
              'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
          })
          .exactOptional(),
        crc32c: z
          .string()
          .meta({
            description:
              'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        customTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in RFC 3339 format specified by the user for an object.',
          })
          .exactOptional(),
        customerEncryption: z
          .object({
            encryptionAlgorithm: z
              .string()
              .meta({ description: 'The encryption algorithm.' })
              .exactOptional(),
            keySha256: z
              .string()
              .meta({ description: 'SHA256 hash value of the encryption key.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the object.' })
          .exactOptional(),
        eventBasedHold: z
          .boolean()
          .meta({
            description:
              "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
          })
          .exactOptional(),
        generation: z
          .string()
          .meta({
            description: 'The content generation of this object. Used for object versioning.',
          })
          .exactOptional(),
        hardDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the object, including the bucket name, object name, and generation number.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#object')
          .meta({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          })
          .exactOptional(),
        kmsKeyName: z
          .string()
          .meta({
            description:
              'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
          })
          .exactOptional(),
        md5Hash: z
          .string()
          .meta({
            description:
              'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
          })
          .exactOptional(),
        mediaLink: z.string().meta({ description: 'Media download link.' }).exactOptional(),
        metadata: z
          .record(z.string(), z.string().meta({ description: 'An individual metadata entry.' }))
          .meta({ description: 'User-provided metadata, in key/value pairs.' })
          .exactOptional(),
        metageneration: z
          .string()
          .meta({
            description:
              'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the object. Required if not specified by URL parameter.',
          })
          .exactOptional(),
        owner: z
          .object({
            entity: z
              .string()
              .meta({ description: 'The entity, in the form user-userId.' })
              .exactOptional(),
            entityId: z.string().meta({ description: 'The ID for the entity.' }).exactOptional(),
          })
          .meta({
            description: 'The owner of the object. This will always be the uploader of the object.',
          })
          .exactOptional(),
        retention: z
          .object({
            mode: z
              .string()
              .meta({
                description: "The bucket's object retention mode, can only be Unlocked or Locked.",
              })
              .exactOptional(),
            retainUntilTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'A time in RFC 3339 format until which object retention protects this object.',
              })
              .exactOptional(),
          })
          .meta({ description: 'A collection of object level retention parameters.' })
          .exactOptional(),
        retentionExpirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The link to this object.' }).exactOptional(),
        size: z
          .string()
          .meta({ description: 'Content-Length of the data in bytes.' })
          .exactOptional(),
        softDeleteTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The time at which the object became soft-deleted in RFC 3339 format.',
          })
          .exactOptional(),
        storageClass: z
          .string()
          .meta({ description: 'Storage class of the object.' })
          .exactOptional(),
        temporaryHold: z
          .boolean()
          .meta({
            description:
              'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the object in RFC 3339 format.' })
          .exactOptional(),
        timeDeleted: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
          })
          .exactOptional(),
        timeStorageClassUpdated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
          })
          .exactOptional(),
      }),
    )
    .output(RewriteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
