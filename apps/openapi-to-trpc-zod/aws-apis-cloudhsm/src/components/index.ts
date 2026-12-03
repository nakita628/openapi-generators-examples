import * as z from 'zod'

export const StringSchema = z.string().regex(/[\w :+=.\/\\-]*/)

export type StringSchema = z.infer<typeof StringSchema>

export const AddTagsToResourceResponseSchema = z.object({
  Status: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The status of the operation.' }),
  ),
})

export type AddTagsToResourceResponseSchema = z.infer<typeof AddTagsToResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({
    description:
      'A key-value pair that identifies or specifies metadata about an AWS CloudHSM resource.',
  })

export type TagSchema = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagListSchema = z.infer<typeof TagListSchema>

export const AddTagsToResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the AWS CloudHSM resource to tag.' }),
  ),
  TagList: z.intersection(TagListSchema, z.any().meta({ description: 'One or more tags.' })),
})

export type AddTagsToResourceRequestSchema = z.infer<typeof AddTagsToResourceRequestSchema>

export const CloudHsmServiceExceptionSchema = z.any()

export type CloudHsmServiceExceptionSchema = z.infer<typeof CloudHsmServiceExceptionSchema>

export const CloudHsmInternalExceptionSchema = z.any()

export type CloudHsmInternalExceptionSchema = z.infer<typeof CloudHsmInternalExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const HapgArnSchema = z
  .string()
  .regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hapg-[0-9a-f]{8}/)

export type HapgArnSchema = z.infer<typeof HapgArnSchema>

export const CreateHapgResponseSchema = z
  .object({
    HapgArn: z
      .intersection(
        HapgArnSchema,
        z.any().meta({ description: 'The ARN of the high-availability partition group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of the <a>CreateHAPartitionGroup</a> action.' })

export type CreateHapgResponseSchema = z.infer<typeof CreateHapgResponseSchema>

export const LabelSchema = z.string().regex(/[a-zA-Z0-9_.-]{1,64}/)

export type LabelSchema = z.infer<typeof LabelSchema>

export const CreateHapgRequestSchema = z
  .object({
    Label: z.intersection(
      LabelSchema,
      z.any().meta({ description: 'The label of the new high-availability partition group.' }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>CreateHapgRequest</a> action.' })

export type CreateHapgRequestSchema = z.infer<typeof CreateHapgRequestSchema>

export const HsmArnSchema = z
  .string()
  .regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}/)
  .meta({ description: 'An ARN that identifies an HSM.' })

export type HsmArnSchema = z.infer<typeof HsmArnSchema>

export const CreateHsmResponseSchema = z
  .object({
    HsmArn: z
      .intersection(HsmArnSchema, z.any().meta({ description: 'The ARN of the HSM.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of the <code>CreateHsm</code> operation.' })

export type CreateHsmResponseSchema = z.infer<typeof CreateHsmResponseSchema>

export const SubnetIdSchema = z.string().regex(/subnet-[0-9a-f]{8}/)

export type SubnetIdSchema = z.infer<typeof SubnetIdSchema>

export const SshKeySchema = z.string().regex(/[a-zA-Z0-9+\/= ._:\\@-]*/)

export type SshKeySchema = z.infer<typeof SshKeySchema>

export const IpAddressSchema = z.string().regex(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/)

export type IpAddressSchema = z.infer<typeof IpAddressSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/arn:aws(-iso)?:iam::[0-9]{12}:role\/[a-zA-Z0-9_\+=,\.\-@]{1,64}/)

export type IamRoleArnSchema = z.infer<typeof IamRoleArnSchema>

export const ExternalIdSchema = z.string().regex(/[\w :+=.\/-]*/)

export type ExternalIdSchema = z.infer<typeof ExternalIdSchema>

export const SubscriptionTypeSchema = z
  .literal('PRODUCTION')
  .meta({
    description:
      '<p>Specifies the type of subscription for the HSM.</p> <ul> <li> <p> <b>PRODUCTION</b> - The HSM is being used in a production environment.</p> </li> <li> <p> <b>TRIAL</b> - The HSM is being used in a product trial.</p> </li> </ul>',
  })

export type SubscriptionTypeSchema = z.infer<typeof SubscriptionTypeSchema>

export const ClientTokenSchema = z.string().regex(/[a-zA-Z0-9]{1,64}/)

export type ClientTokenSchema = z.infer<typeof ClientTokenSchema>

export const CreateHsmRequestSchema = z
  .object({
    SubnetId: z.intersection(
      SubnetIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the subnet in your VPC in which to place the HSM.',
        }),
    ),
    SshKey: z.intersection(
      SshKeySchema,
      z.any().meta({ description: 'The SSH public key to install on the HSM.' }),
    ),
    EniIp: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              "<p>The IP address to assign to the HSM's ENI.</p> <p>If an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the subnet.</p>",
          }),
      )
      .exactOptional(),
    IamRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an IAM role to enable the AWS CloudHSM service to allocate an ENI on your behalf.',
        }),
    ),
    ExternalId: z
      .intersection(
        ExternalIdSchema,
        z.any().meta({ description: 'The external ID from <code>IamRoleArn</code>, if present.' }),
      )
      .exactOptional(),
    SubscriptionType: SubscriptionTypeSchema,
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'A user-defined token to ensure idempotence. Subsequent calls to this operation with the same token will be ignored.',
          }),
      )
      .exactOptional(),
    SyslogIp: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <code>CreateHsm</code> operation.' })

export type CreateHsmRequestSchema = z.infer<typeof CreateHsmRequestSchema>

export const ClientArnSchema = z
  .string()
  .regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:client-[0-9a-f]{8}/)

export type ClientArnSchema = z.infer<typeof ClientArnSchema>

export const CreateLunaClientResponseSchema = z
  .object({
    ClientArn: z
      .intersection(ClientArnSchema, z.any().meta({ description: 'The ARN of the client.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of the <a>CreateLunaClient</a> action.' })

export type CreateLunaClientResponseSchema = z.infer<typeof CreateLunaClientResponseSchema>

export const ClientLabelSchema = z.string().regex(/[a-zA-Z0-9_.-]{2,64}/)

export type ClientLabelSchema = z.infer<typeof ClientLabelSchema>

export const CertificateSchema = z
  .string()
  .regex(/[\w :+=.\/\n-]*/)
  .min(600)
  .max(2400)

export type CertificateSchema = z.infer<typeof CertificateSchema>

export const CreateLunaClientRequestSchema = z
  .object({
    Label: z
      .intersection(ClientLabelSchema, z.any().meta({ description: 'The label for the client.' }))
      .exactOptional(),
    Certificate: z.intersection(
      CertificateSchema,
      z
        .any()
        .meta({
          description:
            'The contents of a Base64-Encoded X.509 v3 certificate to be installed on the HSMs used by this client.',
        }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>CreateLunaClient</a> action.' })

export type CreateLunaClientRequestSchema = z.infer<typeof CreateLunaClientRequestSchema>

export const DeleteHapgResponseSchema = z
  .object({
    Status: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The status of the action.' }),
    ),
  })
  .meta({ description: 'Contains the output of the <a>DeleteHapg</a> action.' })

export type DeleteHapgResponseSchema = z.infer<typeof DeleteHapgResponseSchema>

export const DeleteHapgRequestSchema = z
  .object({
    HapgArn: z.intersection(
      HapgArnSchema,
      z.any().meta({ description: 'The ARN of the high-availability partition group to delete.' }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>DeleteHapg</a> action.' })

export type DeleteHapgRequestSchema = z.infer<typeof DeleteHapgRequestSchema>

export const DeleteHsmResponseSchema = z
  .object({
    Status: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The status of the operation.' }),
    ),
  })
  .meta({ description: 'Contains the output of the <a>DeleteHsm</a> operation.' })

export type DeleteHsmResponseSchema = z.infer<typeof DeleteHsmResponseSchema>

export const DeleteHsmRequestSchema = z
  .object({
    HsmArn: z.intersection(
      HsmArnSchema,
      z.any().meta({ description: 'The ARN of the HSM to delete.' }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>DeleteHsm</a> operation.' })

export type DeleteHsmRequestSchema = z.infer<typeof DeleteHsmRequestSchema>

export const DeleteLunaClientResponseSchema = z.object({
  Status: z.intersection(StringSchema, z.any().meta({ description: 'The status of the action.' })),
})

export type DeleteLunaClientResponseSchema = z.infer<typeof DeleteLunaClientResponseSchema>

export const DeleteLunaClientRequestSchema = z.object({
  ClientArn: z.intersection(
    ClientArnSchema,
    z.any().meta({ description: 'The ARN of the client to delete.' }),
  ),
})

export type DeleteLunaClientRequestSchema = z.infer<typeof DeleteLunaClientRequestSchema>

export const HsmListSchema = z
  .array(HsmArnSchema)
  .meta({ description: 'Contains a list of ARNs that identify the HSMs.' })

export type HsmListSchema = z.infer<typeof HsmListSchema>

export const TimestampSchema = z.string().regex(/\d*/)

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const PartitionSerialSchema = z.string().regex(/\d{6,12}/)

export type PartitionSerialSchema = z.infer<typeof PartitionSerialSchema>

export const PartitionSerialListSchema = z.array(PartitionSerialSchema)

export type PartitionSerialListSchema = z.infer<typeof PartitionSerialListSchema>

export const CloudHsmObjectStateSchema = z.enum(['READY', 'UPDATING', 'DEGRADED'])

export type CloudHsmObjectStateSchema = z.infer<typeof CloudHsmObjectStateSchema>

export const DescribeHapgResponseSchema = z
  .object({
    HapgArn: z
      .intersection(
        HapgArnSchema,
        z.any().meta({ description: 'The ARN of the high-availability partition group.' }),
      )
      .exactOptional(),
    HapgSerial: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The serial number of the high-availability partition group.' }),
      )
      .exactOptional(),
    HsmsLastActionFailed: z
      .intersection(HsmListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    HsmsPendingDeletion: z
      .intersection(HsmListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    HsmsPendingRegistration: z
      .intersection(HsmListSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    Label: z
      .intersection(
        LabelSchema,
        z.any().meta({ description: 'The label for the high-availability partition group.' }),
      )
      .exactOptional(),
    LastModifiedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the high-availability partition group was last modified.',
          }),
      )
      .exactOptional(),
    PartitionSerialList: z
      .intersection(
        PartitionSerialListSchema,
        z
          .any()
          .meta({
            description:
              'The list of partition serial numbers that belong to the high-availability partition group.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CloudHsmObjectStateSchema,
        z.any().meta({ description: 'The state of the high-availability partition group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of the <a>DescribeHapg</a> action.' })

export type DescribeHapgResponseSchema = z.infer<typeof DescribeHapgResponseSchema>

export const DescribeHapgRequestSchema = z
  .object({
    HapgArn: z.intersection(
      HapgArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the high-availability partition group to describe.' }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>DescribeHapg</a> action.' })

export type DescribeHapgRequestSchema = z.infer<typeof DescribeHapgRequestSchema>

export const HsmStatusSchema = z.enum([
  'PENDING',
  'RUNNING',
  'UPDATING',
  'SUSPENDED',
  'TERMINATING',
  'TERMINATED',
  'DEGRADED',
])

export type HsmStatusSchema = z.infer<typeof HsmStatusSchema>

export const AZSchema = z.string().regex(/[a-zA-Z0-9\-]*/)

export type AZSchema = z.infer<typeof AZSchema>

export const EniIdSchema = z.string().regex(/eni-[0-9a-f]{8}/)

export type EniIdSchema = z.infer<typeof EniIdSchema>

export const VpcIdSchema = z.string().regex(/vpc-[0-9a-f]{8}/)

export type VpcIdSchema = z.infer<typeof VpcIdSchema>

export const HsmSerialNumberSchema = z.string().regex(/\d{1,16}/)

export type HsmSerialNumberSchema = z.infer<typeof HsmSerialNumberSchema>

export const PartitionArnSchema = z
  .string()
  .regex(/arn:aws(-iso)?:cloudhsm:[a-zA-Z0-9\-]*:[0-9]{12}:hsm-[0-9a-f]{8}\/partition-[0-9]{6,12}/)

export type PartitionArnSchema = z.infer<typeof PartitionArnSchema>

export const PartitionListSchema = z.array(PartitionArnSchema)

export type PartitionListSchema = z.infer<typeof PartitionListSchema>

export const DescribeHsmResponseSchema = z
  .object({
    HsmArn: z
      .intersection(HsmArnSchema, z.any().meta({ description: 'The ARN of the HSM.' }))
      .exactOptional(),
    Status: z
      .intersection(HsmStatusSchema, z.any().meta({ description: 'The status of the HSM.' }))
      .exactOptional(),
    StatusDetails: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Contains additional information about the status of the HSM.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        AZSchema,
        z.any().meta({ description: 'The Availability Zone that the HSM is in.' }),
      )
      .exactOptional(),
    EniId: z
      .intersection(
        EniIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the elastic network interface (ENI) attached to the HSM.',
          }),
      )
      .exactOptional(),
    EniIp: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: "The IP address assigned to the HSM's ENI." }),
      )
      .exactOptional(),
    SubscriptionType: SubscriptionTypeSchema.exactOptional(),
    SubscriptionStartDate: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The subscription start date.' }))
      .exactOptional(),
    SubscriptionEndDate: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The subscription end date.' }))
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The identifier of the VPC that the HSM is in.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z.any().meta({ description: 'The identifier of the subnet that the HSM is in.' }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z.any().meta({ description: 'The ARN of the IAM role assigned to the HSM.' }),
      )
      .exactOptional(),
    SerialNumber: z
      .intersection(
        HsmSerialNumberSchema,
        z.any().meta({ description: 'The serial number of the HSM.' }),
      )
      .exactOptional(),
    VendorName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the HSM vendor.' }))
      .exactOptional(),
    HsmType: z
      .intersection(StringSchema, z.any().meta({ description: 'The HSM model type.' }))
      .exactOptional(),
    SoftwareVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The HSM software version.' }))
      .exactOptional(),
    SshPublicKey: z
      .intersection(SshKeySchema, z.any().meta({ description: 'The public SSH key.' }))
      .exactOptional(),
    SshKeyLastUpdated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the SSH key was last updated.' }),
      )
      .exactOptional(),
    ServerCertUri: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URI of the certificate server.' }),
      )
      .exactOptional(),
    ServerCertLastUpdated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time that the server certificate was last updated.' }),
      )
      .exactOptional(),
    Partitions: z
      .intersection(
        PartitionListSchema,
        z.any().meta({ description: 'The list of partitions on the HSM.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of the <a>DescribeHsm</a> operation.' })

export type DescribeHsmResponseSchema = z.infer<typeof DescribeHsmResponseSchema>

export const DescribeHsmRequestSchema = z
  .object({
    HsmArn: z
      .intersection(
        HsmArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the HSM. Either the <code>HsmArn</code> or the <code>SerialNumber</code> parameter must be specified.',
          }),
      )
      .exactOptional(),
    HsmSerialNumber: z
      .intersection(
        HsmSerialNumberSchema,
        z
          .any()
          .meta({
            description:
              'The serial number of the HSM. Either the <code>HsmArn</code> or the <code>HsmSerialNumber</code> parameter must be specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>DescribeHsm</a> operation.' })

export type DescribeHsmRequestSchema = z.infer<typeof DescribeHsmRequestSchema>

export const CertificateFingerprintSchema = z
  .string()
  .regex(/([0-9a-fA-F][0-9a-fA-F]:){15}[0-9a-fA-F][0-9a-fA-F]/)

export type CertificateFingerprintSchema = z.infer<typeof CertificateFingerprintSchema>

export const DescribeLunaClientResponseSchema = z.object({
  ClientArn: z
    .intersection(ClientArnSchema, z.any().meta({ description: 'The ARN of the client.' }))
    .exactOptional(),
  Certificate: z
    .intersection(
      CertificateSchema,
      z.any().meta({ description: 'The certificate installed on the HSMs used by this client.' }),
    )
    .exactOptional(),
  CertificateFingerprint: z
    .intersection(
      CertificateFingerprintSchema,
      z.any().meta({ description: 'The certificate fingerprint.' }),
    )
    .exactOptional(),
  LastModifiedTimestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time the client was last modified.' }),
    )
    .exactOptional(),
  Label: z
    .intersection(LabelSchema, z.any().meta({ description: 'The label of the client.' }))
    .exactOptional(),
})

export type DescribeLunaClientResponseSchema = z.infer<typeof DescribeLunaClientResponseSchema>

export const DescribeLunaClientRequestSchema = z.object({
  ClientArn: z
    .intersection(ClientArnSchema, z.any().meta({ description: 'The ARN of the client.' }))
    .exactOptional(),
  CertificateFingerprint: z
    .intersection(
      CertificateFingerprintSchema,
      z.any().meta({ description: 'The certificate fingerprint.' }),
    )
    .exactOptional(),
})

export type DescribeLunaClientRequestSchema = z.infer<typeof DescribeLunaClientRequestSchema>

export const GetConfigResponseSchema = z.object({
  ConfigType: z
    .intersection(StringSchema, z.any().meta({ description: 'The type of credentials.' }))
    .exactOptional(),
  ConfigFile: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The chrystoki.conf configuration file.' }),
    )
    .exactOptional(),
  ConfigCred: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The certificate file containing the server.pem files of the HSMs.' }),
    )
    .exactOptional(),
})

export type GetConfigResponseSchema = z.infer<typeof GetConfigResponseSchema>

export const ClientVersionSchema = z.enum(['5.1', '5.3'])

export type ClientVersionSchema = z.infer<typeof ClientVersionSchema>

export const HapgListSchema = z.array(HapgArnSchema)

export type HapgListSchema = z.infer<typeof HapgListSchema>

export const GetConfigRequestSchema = z.object({
  ClientArn: z.intersection(
    ClientArnSchema,
    z.any().meta({ description: 'The ARN of the client.' }),
  ),
  ClientVersion: z.intersection(
    ClientVersionSchema,
    z.any().meta({ description: 'The client version.' }),
  ),
  HapgList: z.intersection(
    HapgListSchema,
    z
      .any()
      .meta({
        description:
          'A list of ARNs that identify the high-availability partition groups that are associated with the client.',
      }),
  ),
})

export type GetConfigRequestSchema = z.infer<typeof GetConfigRequestSchema>

export const AZListSchema = z.array(AZSchema)

export type AZListSchema = z.infer<typeof AZListSchema>

export const ListAvailableZonesResponseSchema = z.object({
  AZList: z
    .intersection(
      AZListSchema,
      z
        .any()
        .meta({
          description: 'The list of Availability Zones that have available AWS CloudHSM capacity.',
        }),
    )
    .exactOptional(),
})

export type ListAvailableZonesResponseSchema = z.infer<typeof ListAvailableZonesResponseSchema>

export const ListAvailableZonesRequestSchema = z
  .object({})
  .meta({ description: 'Contains the inputs for the <a>ListAvailableZones</a> action.' })

export type ListAvailableZonesRequestSchema = z.infer<typeof ListAvailableZonesRequestSchema>

export const PaginationTokenSchema = z.string().regex(/[a-zA-Z0-9+\/]*/)

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const ListHapgsResponseSchema = z.object({
  HapgList: z.intersection(
    HapgListSchema,
    z.any().meta({ description: 'The list of high-availability partition groups.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, more results are available. Pass this value to <code>ListHapgs</code> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type ListHapgsResponseSchema = z.infer<typeof ListHapgsResponseSchema>

export const ListHapgsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>NextToken</code> value from a previous call to <code>ListHapgs</code>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
})

export type ListHapgsRequestSchema = z.infer<typeof ListHapgsRequestSchema>

export const ListHsmsResponseSchema = z
  .object({
    HsmList: z
      .intersection(
        HsmListSchema,
        z.any().meta({ description: 'The list of ARNs that identify the HSMs.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'If not null, more results are available. Pass this value to <code>ListHsms</code> to retrieve the next set of items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of the <code>ListHsms</code> operation.' })

export type ListHsmsResponseSchema = z.infer<typeof ListHsmsResponseSchema>

export const ListHsmsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>NextToken</code> value from a previous call to <code>ListHsms</code>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
})

export type ListHsmsRequestSchema = z.infer<typeof ListHsmsRequestSchema>

export const ClientListSchema = z.array(ClientArnSchema)

export type ClientListSchema = z.infer<typeof ClientListSchema>

export const ListLunaClientsResponseSchema = z.object({
  ClientList: z.intersection(
    ClientListSchema,
    z.any().meta({ description: 'The list of clients.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, more results are available. Pass this to <code>ListLunaClients</code> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type ListLunaClientsResponseSchema = z.infer<typeof ListLunaClientsResponseSchema>

export const ListLunaClientsRequestSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>NextToken</code> value from a previous call to <code>ListLunaClients</code>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
})

export type ListLunaClientsRequestSchema = z.infer<typeof ListLunaClientsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  TagList: z.intersection(TagListSchema, z.any().meta({ description: 'One or more tags.' })),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the AWS CloudHSM resource.' }),
  ),
})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const ModifyHapgResponseSchema = z.object({
  HapgArn: z
    .intersection(
      HapgArnSchema,
      z.any().meta({ description: 'The ARN of the high-availability partition group.' }),
    )
    .exactOptional(),
})

export type ModifyHapgResponseSchema = z.infer<typeof ModifyHapgResponseSchema>

export const ModifyHapgRequestSchema = z.object({
  HapgArn: z.intersection(
    HapgArnSchema,
    z.any().meta({ description: 'The ARN of the high-availability partition group to modify.' }),
  ),
  Label: z
    .intersection(
      LabelSchema,
      z.any().meta({ description: 'The new label for the high-availability partition group.' }),
    )
    .exactOptional(),
  PartitionSerialList: z
    .intersection(
      PartitionSerialListSchema,
      z
        .any()
        .meta({
          description:
            'The list of partition serial numbers to make members of the high-availability partition group.',
        }),
    )
    .exactOptional(),
})

export type ModifyHapgRequestSchema = z.infer<typeof ModifyHapgRequestSchema>

export const ModifyHsmResponseSchema = z
  .object({
    HsmArn: z
      .intersection(HsmArnSchema, z.any().meta({ description: 'The ARN of the HSM.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the output of the <a>ModifyHsm</a> operation.' })

export type ModifyHsmResponseSchema = z.infer<typeof ModifyHsmResponseSchema>

export const ModifyHsmRequestSchema = z
  .object({
    HsmArn: z.intersection(
      HsmArnSchema,
      z.any().meta({ description: 'The ARN of the HSM to modify.' }),
    ),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description:
              'The new identifier of the subnet that the HSM is in. The new subnet must be in the same Availability Zone as the current subnet.',
          }),
      )
      .exactOptional(),
    EniIp: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>The new IP address for the elastic network interface (ENI) attached to the HSM.</p> <p>If the HSM is moved to a different subnet, and an IP address is not specified, an IP address will be randomly chosen from the CIDR range of the new subnet.</p>',
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(IamRoleArnSchema, z.any().meta({ description: 'The new IAM role ARN.' }))
      .exactOptional(),
    ExternalId: z
      .intersection(ExternalIdSchema, z.any().meta({ description: 'The new external ID.' }))
      .exactOptional(),
    SyslogIp: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The new IP address for the syslog monitoring server. The AWS CloudHSM service only supports one syslog monitoring server.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>ModifyHsm</a> operation.' })

export type ModifyHsmRequestSchema = z.infer<typeof ModifyHsmRequestSchema>

export const ModifyLunaClientResponseSchema = z.object({
  ClientArn: z
    .intersection(ClientArnSchema, z.any().meta({ description: 'The ARN of the client.' }))
    .exactOptional(),
})

export type ModifyLunaClientResponseSchema = z.infer<typeof ModifyLunaClientResponseSchema>

export const ModifyLunaClientRequestSchema = z.object({
  ClientArn: z.intersection(
    ClientArnSchema,
    z.any().meta({ description: 'The ARN of the client.' }),
  ),
  Certificate: z.intersection(
    CertificateSchema,
    z.any().meta({ description: 'The new certificate for the client.' }),
  ),
})

export type ModifyLunaClientRequestSchema = z.infer<typeof ModifyLunaClientRequestSchema>

export const RemoveTagsFromResourceResponseSchema = z.object({
  Status: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The status of the operation.' }),
  ),
})

export type RemoveTagsFromResourceResponseSchema = z.infer<
  typeof RemoveTagsFromResourceResponseSchema
>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const RemoveTagsFromResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the AWS CloudHSM resource.' }),
  ),
  TagKeyList: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The tag key or keys to remove.</p> <p>Specify only the tag key to remove (not the value). To overwrite the value for an existing tag, use <a>AddTagsToResource</a>.</p>',
      }),
  ),
})

export type RemoveTagsFromResourceRequestSchema = z.infer<
  typeof RemoveTagsFromResourceRequestSchema
>
