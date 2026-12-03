import * as z from 'zod'

export const ClientRequestTokenSchema = z
  .string()
  .regex(/^[\w:\/-]+$/)
  .min(1)
  .max(256)

export type ClientRequestTokenSchema = z.infer<typeof ClientRequestTokenSchema>

export const AssociateTeamMemberResultSchema = z.object({
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'The user- or system-generated token from the initial request that can be used to repeat the request.',
        }),
    )
    .exactOptional(),
})

export type AssociateTeamMemberResultSchema = z.infer<typeof AssociateTeamMemberResultSchema>

export const ProjectIdSchema = z
  .string()
  .regex(/^[a-z][a-z0-9-]+$/)
  .min(2)
  .max(15)

export type ProjectIdSchema = z.infer<typeof ProjectIdSchema>

export const UserArnSchema = z
  .string()
  .regex(/^arn:aws:iam::\d{12}:user(?:(\u002F)|(\u002F[\u0021-\u007E]+\u002F))[\w+=,.@-]+$/)
  .min(32)
  .max(95)

export type UserArnSchema = z.infer<typeof UserArnSchema>

export const RoleSchema = z.string().regex(/^(Owner|Viewer|Contributor)$/)

export type RoleSchema = z.infer<typeof RoleSchema>

export const RemoteAccessAllowedSchema = z.boolean()

export type RemoteAccessAllowedSchema = z.infer<typeof RemoteAccessAllowedSchema>

export const AssociateTeamMemberRequestSchema = z.object({
  projectId: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project to which you will add the IAM user.' }),
  ),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A user- or system-generated token that identifies the entity that requested the team member association to the project. This token can be used to repeat the request.',
        }),
    )
    .exactOptional(),
  userArn: z.intersection(
    UserArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) for the IAM user you want to add to the AWS CodeStar project.',
      }),
  ),
  projectRole: z.intersection(
    RoleSchema,
    z
      .any()
      .meta({
        description:
          'The AWS CodeStar project role that will apply to this user. This role determines what actions a user can take in an AWS CodeStar project.',
      }),
  ),
  remoteAccessAllowed: z
    .intersection(
      RemoteAccessAllowedSchema,
      z
        .any()
        .meta({
          description:
            'Whether the team member is allowed to use an SSH public/private key pair to remotely access project resources, for example Amazon EC2 instances.',
        }),
    )
    .exactOptional(),
})

export type AssociateTeamMemberRequestSchema = z.infer<typeof AssociateTeamMemberRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const ProjectNotFoundExceptionSchema = z.any()

export type ProjectNotFoundExceptionSchema = z.infer<typeof ProjectNotFoundExceptionSchema>

export const TeamMemberAlreadyAssociatedExceptionSchema = z.any()

export type TeamMemberAlreadyAssociatedExceptionSchema = z.infer<
  typeof TeamMemberAlreadyAssociatedExceptionSchema
>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const InvalidServiceRoleExceptionSchema = z.any()

export type InvalidServiceRoleExceptionSchema = z.infer<typeof InvalidServiceRoleExceptionSchema>

export const ProjectConfigurationExceptionSchema = z.any()

export type ProjectConfigurationExceptionSchema = z.infer<
  typeof ProjectConfigurationExceptionSchema
>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationExceptionSchema = z.infer<
  typeof ConcurrentModificationExceptionSchema
>

export const ProjectArnSchema = z
  .string()
  .regex(/^arn:aws[^:\s]*:codestar:[^:\s]+:[0-9]{12}:project\/[a-z]([a-z0-9|-])+$/)

export type ProjectArnSchema = z.infer<typeof ProjectArnSchema>

export const ProjectTemplateIdSchema = z
  .string()
  .regex(
    /^arn:aws[^:\s]{0,5}:codestar:[^:\s]+::project-template(\/(github|codecommit))?\/[a-z0-9-]+$/,
  )
  .min(1)

export type ProjectTemplateIdSchema = z.infer<typeof ProjectTemplateIdSchema>

export const CreateProjectResultSchema = z.object({
  id: z.intersection(ProjectIdSchema, z.any().meta({ description: 'The ID of the project.' })),
  arn: z.intersection(
    ProjectArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the created project.' }),
  ),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A user- or system-generated token that identifies the entity that requested project creation.',
        }),
    )
    .exactOptional(),
  projectTemplateId: z
    .intersection(
      ProjectTemplateIdSchema,
      z.any().meta({ description: 'Reserved for future use.' }),
    )
    .exactOptional(),
})

export type CreateProjectResultSchema = z.infer<typeof CreateProjectResultSchema>

export const ProjectNameSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(100)

export type ProjectNameSchema = z.infer<typeof ProjectNameSchema>

export const ProjectDescriptionSchema = z
  .string()
  .regex(/^$|^\S(.*\S)?$/)
  .max(1024)

export type ProjectDescriptionSchema = z.infer<typeof ProjectDescriptionSchema>

export const BucketNameSchema = z.string().min(3).max(63)

export type BucketNameSchema = z.infer<typeof BucketNameSchema>

export const BucketKeySchema = z.string()

export type BucketKeySchema = z.infer<typeof BucketKeySchema>

export const S3LocationSchema = z
  .object({
    bucketName: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 bucket name where the source code files provided with the project request are stored.',
          }),
      )
      .exactOptional(),
    bucketKey: z
      .intersection(
        BucketKeySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 object key where the source code files provided with the project request are stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon S3 location where the source code files provided with the project request are stored.',
  })

export type S3LocationSchema = z.infer<typeof S3LocationSchema>

export const CodeSourceSchema = z
  .object({
    s3: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'Information about the Amazon S3 location where the source code files provided with the project request are stored. ',
        }),
    ),
  })
  .meta({
    description:
      'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
  })

export type CodeSourceSchema = z.infer<typeof CodeSourceSchema>

export const RepositoryNameSchema = z
  .string()
  .regex(/^\S[\w.-]*$/)
  .min(1)
  .max(100)

export type RepositoryNameSchema = z.infer<typeof RepositoryNameSchema>

export const CodeCommitCodeDestinationSchema = z
  .object({
    name: z.intersection(
      RepositoryNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the AWS CodeCommit repository to be created in AWS CodeStar.',
        }),
    ),
  })
  .meta({
    description:
      'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  })

export type CodeCommitCodeDestinationSchema = z.infer<typeof CodeCommitCodeDestinationSchema>

export const RepositoryDescriptionSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(1000)

export type RepositoryDescriptionSchema = z.infer<typeof RepositoryDescriptionSchema>

export const RepositoryTypeSchema = z.string().regex(/^(user|organization|User|Organization)$/)

export type RepositoryTypeSchema = z.infer<typeof RepositoryTypeSchema>

export const RepositoryOwnerSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(100)

export type RepositoryOwnerSchema = z.infer<typeof RepositoryOwnerSchema>

export const RepositoryIsPrivateSchema = z.boolean()

export type RepositoryIsPrivateSchema = z.infer<typeof RepositoryIsPrivateSchema>

export const RepositoryEnableIssuesSchema = z.boolean()

export type RepositoryEnableIssuesSchema = z.infer<typeof RepositoryEnableIssuesSchema>

export const GitHubPersonalTokenSchema = z.string().min(1)

export type GitHubPersonalTokenSchema = z.infer<typeof GitHubPersonalTokenSchema>

export const GitHubCodeDestinationSchema = z
  .object({
    name: z.intersection(
      RepositoryNameSchema,
      z.any().meta({ description: 'Name of the GitHub repository to be created in AWS CodeStar.' }),
    ),
    description: z
      .intersection(
        RepositoryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Description for the GitHub repository to be created in AWS CodeStar. This description displays in GitHub after the repository is created.',
          }),
      )
      .exactOptional(),
    type: z.intersection(
      RepositoryTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of GitHub repository to be created in AWS CodeStar. Valid values are User or Organization.',
        }),
    ),
    owner: z.intersection(
      RepositoryOwnerSchema,
      z
        .any()
        .meta({
          description:
            'The GitHub username for the owner of the GitHub repository to be created in AWS CodeStar. If this repository should be owned by a GitHub organization, provide its name.',
        }),
    ),
    privateRepository: z.intersection(
      RepositoryIsPrivateSchema,
      z.any().meta({ description: 'Whether the GitHub repository is to be a private repository.' }),
    ),
    issuesEnabled: z.intersection(
      RepositoryEnableIssuesSchema,
      z.any().meta({ description: 'Whether to enable issues for the GitHub repository.' }),
    ),
    token: z.intersection(
      GitHubPersonalTokenSchema,
      z
        .any()
        .meta({
          description: "The GitHub user's personal access token for the GitHub repository.",
        }),
    ),
  })
  .meta({
    description:
      'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
  })

export type GitHubCodeDestinationSchema = z.infer<typeof GitHubCodeDestinationSchema>

export const CodeDestinationSchema = z
  .object({
    codeCommit: z
      .intersection(
        CodeCommitCodeDestinationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the AWS CodeCommit repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
          }),
      )
      .exactOptional(),
    gitHub: z
      .intersection(
        GitHubCodeDestinationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the GitHub repository to be created in AWS CodeStar. This is where the source code files provided with the project request will be uploaded after project creation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
  })

export type CodeDestinationSchema = z.infer<typeof CodeDestinationSchema>

export const CodeSchema = z
  .object({
    source: z.intersection(
      CodeSourceSchema,
      z
        .any()
        .meta({
          description:
            'The location where the source code files provided with the project request are stored. AWS CodeStar retrieves the files during project creation.',
        }),
    ),
    destination: z.intersection(
      CodeDestinationSchema,
      z
        .any()
        .meta({
          description:
            'The repository to be created in AWS CodeStar. Valid values are AWS CodeCommit or GitHub. After AWS CodeStar provisions the new repository, the source code files provided with the project request are placed in the repository.',
        }),
    ),
  })
  .meta({
    description:
      'Location and destination information about the source code files provided with the project request. The source code is uploaded to the new project source repository after project creation.',
  })

export type CodeSchema = z.infer<typeof CodeSchema>

export const SourceCodeSchema = z.array(CodeSchema)

export type SourceCodeSchema = z.infer<typeof SourceCodeSchema>

export const ToolchainSourceSchema = z
  .object({
    s3: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket where the toolchain template file provided with the project request is stored.',
        }),
    ),
  })
  .meta({
    description:
      'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
  })

export type ToolchainSourceSchema = z.infer<typeof ToolchainSourceSchema>

export const RoleArnSchema = z.string().min(1).max(1224)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const TemplateParameterValueSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(100)

export type TemplateParameterValueSchema = z.infer<typeof TemplateParameterValueSchema>

export const TemplateParameterMapSchema = z.record(z.string(), TemplateParameterValueSchema)

export type TemplateParameterMapSchema = z.infer<typeof TemplateParameterMapSchema>

export const ToolchainSchema = z
  .object({
    source: z.intersection(
      ToolchainSourceSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 location where the toolchain template file provided with the project request is stored. AWS CodeStar retrieves the file during project creation.',
        }),
    ),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The service role ARN for AWS CodeStar to use for the toolchain template during stack provisioning.',
          }),
      )
      .exactOptional(),
    stackParameters: z
      .intersection(
        TemplateParameterMapSchema,
        z
          .any()
          .meta({
            description:
              'The list of parameter overrides to be passed into the toolchain template during stack provisioning, if any.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The toolchain template file provided with the project request. AWS CodeStar uses the template to provision the toolchain stack in AWS CloudFormation.',
  })

export type ToolchainSchema = z.infer<typeof ToolchainSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema)

export type TagsSchema = z.infer<typeof TagsSchema>

export const CreateProjectRequestSchema = z.object({
  name: z.intersection(
    ProjectNameSchema,
    z
      .any()
      .meta({ description: 'The display name for the project to be created in AWS CodeStar.' }),
  ),
  id: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project to be created in AWS CodeStar.' }),
  ),
  description: z
    .intersection(
      ProjectDescriptionSchema,
      z.any().meta({ description: 'The description of the project, if any.' }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A user- or system-generated token that identifies the entity that requested project creation. This token can be used to repeat the request.',
        }),
    )
    .exactOptional(),
  sourceCode: z
    .intersection(
      SourceCodeSchema,
      z
        .any()
        .meta({
          description:
            'A list of the Code objects submitted with the project request. If this parameter is specified, the request must also include the toolchain parameter.',
        }),
    )
    .exactOptional(),
  toolchain: z
    .intersection(
      ToolchainSchema,
      z
        .any()
        .meta({
          description:
            'The name of the toolchain template file submitted with the project request. If this parameter is specified, the request must also include the sourceCode parameter.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'The tags created for the project.' }))
    .exactOptional(),
})

export type CreateProjectRequestSchema = z.infer<typeof CreateProjectRequestSchema>

export const ProjectAlreadyExistsExceptionSchema = z.any()

export type ProjectAlreadyExistsExceptionSchema = z.infer<
  typeof ProjectAlreadyExistsExceptionSchema
>

export const ProjectCreationFailedExceptionSchema = z.any()

export type ProjectCreationFailedExceptionSchema = z.infer<
  typeof ProjectCreationFailedExceptionSchema
>

export const UserProfileDisplayNameSchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(64)

export type UserProfileDisplayNameSchema = z.infer<typeof UserProfileDisplayNameSchema>

export const EmailSchema = z
  .string()
  .regex(/^[\w-.+]+@[\w-.+]+$/)
  .min(3)
  .max(128)

export type EmailSchema = z.infer<typeof EmailSchema>

export const SshPublicKeySchema = z
  .string()
  .regex(/^[\t\r\n\u0020-\u00FF]*$/)
  .max(16384)

export type SshPublicKeySchema = z.infer<typeof SshPublicKeySchema>

export const CreatedTimestampSchema = z.iso.datetime({ offset: true })

export type CreatedTimestampSchema = z.infer<typeof CreatedTimestampSchema>

export const LastModifiedTimestampSchema = z.iso.datetime({ offset: true })

export type LastModifiedTimestampSchema = z.infer<typeof LastModifiedTimestampSchema>

export const CreateUserProfileResultSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
  ),
  displayName: z
    .intersection(
      UserProfileDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        }),
    )
    .exactOptional(),
  emailAddress: z
    .intersection(
      EmailSchema,
      z
        .any()
        .meta({
          description:
            "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        }),
    )
    .exactOptional(),
  sshPublicKey: z
    .intersection(
      SshPublicKeySchema,
      z
        .any()
        .meta({
          description:
            'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
        }),
    )
    .exactOptional(),
  createdTimestamp: z
    .intersection(
      CreatedTimestampSchema,
      z.any().meta({ description: 'The date the user profile was created, in timestamp format.' }),
    )
    .exactOptional(),
  lastModifiedTimestamp: z
    .intersection(
      LastModifiedTimestampSchema,
      z
        .any()
        .meta({ description: 'The date the user profile was last modified, in timestamp format.' }),
    )
    .exactOptional(),
})

export type CreateUserProfileResultSchema = z.infer<typeof CreateUserProfileResultSchema>

export const CreateUserProfileRequestSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
  ),
  displayName: z.intersection(
    UserProfileDisplayNameSchema,
    z
      .any()
      .meta({
        description:
          'The name that will be displayed as the friendly name for the user in AWS CodeStar. ',
      }),
  ),
  emailAddress: z.intersection(
    EmailSchema,
    z
      .any()
      .meta({
        description:
          "The email address that will be displayed as part of the user's profile in AWS CodeStar.",
      }),
  ),
  sshPublicKey: z
    .intersection(
      SshPublicKeySchema,
      z
        .any()
        .meta({
          description:
            "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
        }),
    )
    .exactOptional(),
})

export type CreateUserProfileRequestSchema = z.infer<typeof CreateUserProfileRequestSchema>

export const UserProfileAlreadyExistsExceptionSchema = z.any()

export type UserProfileAlreadyExistsExceptionSchema = z.infer<
  typeof UserProfileAlreadyExistsExceptionSchema
>

export const StackIdSchema = z
  .string()
  .regex(/^arn:aws[^:\s]*:cloudformation:[^:\s]+:[0-9]{12}:stack\/[^:\s]+\/[^:\s]+$/)

export type StackIdSchema = z.infer<typeof StackIdSchema>

export const DeleteProjectResultSchema = z.object({
  stackId: z
    .intersection(
      StackIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the primary stack in AWS CloudFormation that will be deleted as part of deleting the project and its resources.',
        }),
    )
    .exactOptional(),
  projectArn: z
    .intersection(
      ProjectArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deleted project.' }),
    )
    .exactOptional(),
})

export type DeleteProjectResultSchema = z.infer<typeof DeleteProjectResultSchema>

export const DeleteStackSchema = z.boolean()

export type DeleteStackSchema = z.infer<typeof DeleteStackSchema>

export const DeleteProjectRequestSchema = z.object({
  id: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project to be deleted in AWS CodeStar.' }),
  ),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A user- or system-generated token that identifies the entity that requested project deletion. This token can be used to repeat the request. ',
        }),
    )
    .exactOptional(),
  deleteStack: z
    .intersection(
      DeleteStackSchema,
      z
        .any()
        .meta({
          description:
            'Whether to send a delete request for the primary stack in AWS CloudFormation originally used to generate the project and its resources. This option will delete all AWS resources for the project (except for any buckets in Amazon S3) as well as deleting the project itself. Recommended for most use cases.',
        }),
    )
    .exactOptional(),
})

export type DeleteProjectRequestSchema = z.infer<typeof DeleteProjectRequestSchema>

export const DeleteUserProfileResultSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the user deleted from AWS CodeStar.',
      }),
  ),
})

export type DeleteUserProfileResultSchema = z.infer<typeof DeleteUserProfileResultSchema>

export const DeleteUserProfileRequestSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the user to delete from AWS CodeStar.',
      }),
  ),
})

export type DeleteUserProfileRequestSchema = z.infer<typeof DeleteUserProfileRequestSchema>

export const StateSchema = z
  .string()
  .regex(
    /^(CreateInProgress|CreateComplete|CreateFailed|DeleteComplete|DeleteFailed|DeleteInProgress|UpdateComplete|UpdateInProgress|UpdateFailed|Unknown)$/,
  )

export type StateSchema = z.infer<typeof StateSchema>

export const ReasonSchema = z
  .string()
  .regex(/^$|^\S(.*\S)?$/)
  .max(1024)

export type ReasonSchema = z.infer<typeof ReasonSchema>

export const ProjectStatusSchema = z
  .object({
    state: z.intersection(
      StateSchema,
      z.any().meta({ description: 'The phase of completion for a project creation or deletion.' }),
    ),
    reason: z
      .intersection(
        ReasonSchema,
        z
          .any()
          .meta({
            description:
              'In the case of a project creation or deletion failure, a reason for the failure.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An indication of whether a project creation or deletion is failed or successful.',
  })

export type ProjectStatusSchema = z.infer<typeof ProjectStatusSchema>

export const DescribeProjectResultSchema = z.object({
  name: z
    .intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The display name for the project.' }),
    )
    .exactOptional(),
  id: z
    .intersection(ProjectIdSchema, z.any().meta({ description: 'The ID of the project.' }))
    .exactOptional(),
  arn: z
    .intersection(
      ProjectArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the project.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      ProjectDescriptionSchema,
      z.any().meta({ description: 'The description of the project, if any.' }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'A user- or system-generated token that identifies the entity that requested project creation. ',
        }),
    )
    .exactOptional(),
  createdTimeStamp: z
    .intersection(
      CreatedTimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time the project was created, in timestamp format.' }),
    )
    .exactOptional(),
  stackId: z
    .intersection(
      StackIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the primary stack in AWS CloudFormation used to generate resources for the project.',
        }),
    )
    .exactOptional(),
  projectTemplateId: z
    .intersection(
      ProjectTemplateIdSchema,
      z
        .any()
        .meta({
          description: 'The ID for the AWS CodeStar project template used to create the project.',
        }),
    )
    .exactOptional(),
  status: z
    .intersection(
      ProjectStatusSchema,
      z.any().meta({ description: 'The project creation or deletion status.' }),
    )
    .exactOptional(),
})

export type DescribeProjectResultSchema = z.infer<typeof DescribeProjectResultSchema>

export const DescribeProjectRequestSchema = z.object({
  id: z.intersection(ProjectIdSchema, z.any().meta({ description: 'The ID of the project.' })),
})

export type DescribeProjectRequestSchema = z.infer<typeof DescribeProjectRequestSchema>

export const DescribeUserProfileResultSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user.' }),
  ),
  displayName: z
    .intersection(
      UserProfileDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'The display name shown for the user in AWS CodeStar projects. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
        }),
    )
    .exactOptional(),
  emailAddress: z
    .intersection(
      EmailSchema,
      z.any().meta({ description: 'The email address for the user. Optional.' }),
    )
    .exactOptional(),
  sshPublicKey: z
    .intersection(
      SshPublicKeySchema,
      z
        .any()
        .meta({
          description:
            'The SSH public key associated with the user. This SSH public key is associated with the user profile, and can be used in conjunction with the associated private key for access to project resources, such as Amazon EC2 instances, if a project owner grants remote access to those resources.',
        }),
    )
    .exactOptional(),
  createdTimestamp: z.intersection(
    CreatedTimestampSchema,
    z
      .any()
      .meta({
        description:
          'The date and time when the user profile was created in AWS CodeStar, in timestamp format.',
      }),
  ),
  lastModifiedTimestamp: z.intersection(
    LastModifiedTimestampSchema,
    z
      .any()
      .meta({
        description:
          'The date and time when the user profile was last modified, in timestamp format.',
      }),
  ),
})

export type DescribeUserProfileResultSchema = z.infer<typeof DescribeUserProfileResultSchema>

export const DescribeUserProfileRequestSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user.' }),
  ),
})

export type DescribeUserProfileRequestSchema = z.infer<typeof DescribeUserProfileRequestSchema>

export const UserProfileNotFoundExceptionSchema = z.any()

export type UserProfileNotFoundExceptionSchema = z.infer<typeof UserProfileNotFoundExceptionSchema>

export const DisassociateTeamMemberResultSchema = z.object({})

export type DisassociateTeamMemberResultSchema = z.infer<typeof DisassociateTeamMemberResultSchema>

export const DisassociateTeamMemberRequestSchema = z.object({
  projectId: z.intersection(
    ProjectIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the AWS CodeStar project from which you want to remove a team member.',
      }),
  ),
  userArn: z.intersection(
    UserArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM user or group whom you want to remove from the project.',
      }),
  ),
})

export type DisassociateTeamMemberRequestSchema = z.infer<
  typeof DisassociateTeamMemberRequestSchema
>

export const ProjectSummarySchema = z
  .object({
    projectId: z
      .intersection(ProjectIdSchema, z.any().meta({ description: 'The ID of the project.' }))
      .exactOptional(),
    projectArn: z
      .intersection(
        ProjectArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the metadata for a project.' })

export type ProjectSummarySchema = z.infer<typeof ProjectSummarySchema>

export const ProjectsListSchema = z.array(ProjectSummarySchema)

export type ProjectsListSchema = z.infer<typeof ProjectsListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[\w\/+=]+$/)
  .min(1)
  .max(512)

export type PaginationTokenSchema = z.infer<typeof PaginationTokenSchema>

export const ListProjectsResultSchema = z.object({
  projects: z.intersection(
    ProjectsListSchema,
    z.any().meta({ description: 'A list of projects.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
    )
    .exactOptional(),
})

export type ListProjectsResultSchema = z.infer<typeof ListProjectsResultSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListProjectsRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token to be used to return the next set of results, if the results cannot be returned in one response.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum amount of data that can be contained in a single set of results.',
        }),
    )
    .exactOptional(),
})

export type ListProjectsRequestSchema = z.infer<typeof ListProjectsRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenExceptionSchema = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/^arn\:aws\:\S.*\:.*/)
  .min(11)

export type ResourceIdSchema = z.infer<typeof ResourceIdSchema>

export const ResourceSchema = z
  .object({
    id: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
  })
  .meta({ description: 'Information about a resource for a project.' })

export type ResourceSchema = z.infer<typeof ResourceSchema>

export const ResourcesResultSchema = z.array(ResourceSchema)

export type ResourcesResultSchema = z.infer<typeof ResourcesResultSchema>

export const ListResourcesResultSchema = z.object({
  resources: z
    .intersection(
      ResourcesResultSchema,
      z.any().meta({ description: 'An array of resources associated with the project. ' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesResultSchema = z.infer<typeof ListResourcesResultSchema>

export const ListResourcesRequestSchema = z.object({
  projectId: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token for the next set of results, if the results cannot be returned in one response.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum amount of data that can be contained in a single set of results.',
        }),
    )
    .exactOptional(),
})

export type ListResourcesRequestSchema = z.infer<typeof ListResourcesRequestSchema>

export const ListTagsForProjectResultSchema = z.object({
  tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'The tags for the project.' }))
    .exactOptional(),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Reserved for future use.' }))
    .exactOptional(),
})

export type ListTagsForProjectResultSchema = z.infer<typeof ListTagsForProjectResultSchema>

export const ListTagsForProjectRequestSchema = z.object({
  id: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project to get tags for.' }),
  ),
  nextToken: z
    .intersection(PaginationTokenSchema, z.any().meta({ description: 'Reserved for future use.' }))
    .exactOptional(),
  maxResults: z
    .intersection(MaxResultsSchema, z.any().meta({ description: 'Reserved for future use.' }))
    .exactOptional(),
})

export type ListTagsForProjectRequestSchema = z.infer<typeof ListTagsForProjectRequestSchema>

export const TeamMemberSchema = z
  .object({
    userArn: z.intersection(
      UserArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
    ),
    projectRole: z.intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>. ',
        }),
    ),
    remoteAccessAllowed: z
      .intersection(
        RemoteAccessAllowedSchema,
        z
          .any()
          .meta({
            description:
              'Whether the user is allowed to remotely access project resources using an SSH public/private key pair.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a team member in a project.' })

export type TeamMemberSchema = z.infer<typeof TeamMemberSchema>

export const TeamMemberResultSchema = z.array(TeamMemberSchema)

export type TeamMemberResultSchema = z.infer<typeof TeamMemberResultSchema>

export const ListTeamMembersResultSchema = z.object({
  teamMembers: z.intersection(
    TeamMemberResultSchema,
    z.any().meta({ description: 'A list of team member objects for the project.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
    )
    .exactOptional(),
})

export type ListTeamMembersResultSchema = z.infer<typeof ListTeamMembersResultSchema>

export const ListTeamMembersRequestSchema = z.object({
  projectId: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project for which you want to list team members.' }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token for the next set of results, if the results cannot be returned in one response.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of team members you want returned in a response.',
        }),
    )
    .exactOptional(),
})

export type ListTeamMembersRequestSchema = z.infer<typeof ListTeamMembersRequestSchema>

export const UserProfileSummarySchema = z
  .object({
    userArn: z
      .intersection(
        UserArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
      )
      .exactOptional(),
    displayName: z
      .intersection(
        UserProfileDisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The display name of a user in AWS CodeStar. For example, this could be set to both first and last name ("Mary Major") or a single name ("Mary"). The display name is also used to generate the initial icon associated with the user in AWS CodeStar projects. If spaces are included in the display name, the first character that appears after the space will be used as the second character in the user initial icon. The initial icon displays a maximum of two characters, so a display name with more than one space (for example "Mary Jane Major") would generate an initial icon using the first character and the first character after the space ("MJ", not "MM").',
          }),
      )
      .exactOptional(),
    emailAddress: z
      .intersection(
        EmailSchema,
        z.any().meta({ description: 'The email address associated with the user.' }),
      )
      .exactOptional(),
    sshPublicKey: z
      .intersection(
        SshPublicKeySchema,
        z
          .any()
          .meta({
            description:
              "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Information about a user's profile in AWS CodeStar." })

export type UserProfileSummarySchema = z.infer<typeof UserProfileSummarySchema>

export const UserProfilesListSchema = z.array(UserProfileSummarySchema)

export type UserProfilesListSchema = z.infer<typeof UserProfilesListSchema>

export const ListUserProfilesResultSchema = z.object({
  userProfiles: z.intersection(
    UserProfilesListSchema,
    z
      .any()
      .meta({
        description: 'All the user profiles configured in AWS CodeStar for an AWS account.',
      }),
  ),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token to use when requesting the next set of results, if there are more results to be returned.',
        }),
    )
    .exactOptional(),
})

export type ListUserProfilesResultSchema = z.infer<typeof ListUserProfilesResultSchema>

export const ListUserProfilesRequestSchema = z.object({
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The continuation token for the next set of results, if the results cannot be returned in one response.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return in a response.' }),
    )
    .exactOptional(),
})

export type ListUserProfilesRequestSchema = z.infer<typeof ListUserProfilesRequestSchema>

export const TagProjectResultSchema = z.object({
  tags: z
    .intersection(TagsSchema, z.any().meta({ description: 'The tags for the project.' }))
    .exactOptional(),
})

export type TagProjectResultSchema = z.infer<typeof TagProjectResultSchema>

export const TagProjectRequestSchema = z.object({
  id: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project you want to add a tag to.' }),
  ),
  tags: z.intersection(
    TagsSchema,
    z.any().meta({ description: 'The tags you want to add to the project.' }),
  ),
})

export type TagProjectRequestSchema = z.infer<typeof TagProjectRequestSchema>

export const UntagProjectResultSchema = z.object({})

export type UntagProjectResultSchema = z.infer<typeof UntagProjectResultSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagKeysSchema = z.array(TagKeySchema)

export type TagKeysSchema = z.infer<typeof TagKeysSchema>

export const UntagProjectRequestSchema = z.object({
  id: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project to remove tags from.' }),
  ),
  tags: z.intersection(
    TagKeysSchema,
    z.any().meta({ description: 'The tags to remove from the project.' }),
  ),
})

export type UntagProjectRequestSchema = z.infer<typeof UntagProjectRequestSchema>

export const UpdateProjectResultSchema = z.object({})

export type UpdateProjectResultSchema = z.infer<typeof UpdateProjectResultSchema>

export const UpdateProjectRequestSchema = z.object({
  id: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project you want to update.' }),
  ),
  name: z
    .intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project you want to update.' }),
    )
    .exactOptional(),
  description: z
    .intersection(
      ProjectDescriptionSchema,
      z.any().meta({ description: 'The description of the project, if any.' }),
    )
    .exactOptional(),
})

export type UpdateProjectRequestSchema = z.infer<typeof UpdateProjectRequestSchema>

export const UpdateTeamMemberResultSchema = z.object({
  userArn: z
    .intersection(
      UserArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the user whose team membership attributes were updated.',
        }),
    )
    .exactOptional(),
  projectRole: z
    .intersection(
      RoleSchema,
      z.any().meta({ description: 'The project role granted to the user.' }),
    )
    .exactOptional(),
  remoteAccessAllowed: z
    .intersection(
      RemoteAccessAllowedSchema,
      z
        .any()
        .meta({
          description:
            "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile.",
        }),
    )
    .exactOptional(),
})

export type UpdateTeamMemberResultSchema = z.infer<typeof UpdateTeamMemberResultSchema>

export const UpdateTeamMemberRequestSchema = z.object({
  projectId: z.intersection(
    ProjectIdSchema,
    z.any().meta({ description: 'The ID of the project.' }),
  ),
  userArn: z.intersection(
    UserArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the user for whom you want to change team membership attributes.',
      }),
  ),
  projectRole: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The role assigned to the user in the project. Project roles have different levels of access. For more information, see <a href="http://docs.aws.amazon.com/codestar/latest/userguide/working-with-teams.html">Working with Teams</a> in the <i>AWS CodeStar User Guide</i>.',
        }),
    )
    .exactOptional(),
  remoteAccessAllowed: z
    .intersection(
      RemoteAccessAllowedSchema,
      z
        .any()
        .meta({
          description:
            "Whether a team member is allowed to remotely access project resources using the SSH public key associated with the user's profile. Even if this is set to True, the user must associate a public key with their profile before the user can access resources.",
        }),
    )
    .exactOptional(),
})

export type UpdateTeamMemberRequestSchema = z.infer<typeof UpdateTeamMemberRequestSchema>

export const TeamMemberNotFoundExceptionSchema = z.any()

export type TeamMemberNotFoundExceptionSchema = z.infer<typeof TeamMemberNotFoundExceptionSchema>

export const UpdateUserProfileResultSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the user in IAM.' }),
  ),
  displayName: z
    .intersection(
      UserProfileDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        }),
    )
    .exactOptional(),
  emailAddress: z
    .intersection(
      EmailSchema,
      z
        .any()
        .meta({
          description:
            "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        }),
    )
    .exactOptional(),
  sshPublicKey: z
    .intersection(
      SshPublicKeySchema,
      z
        .any()
        .meta({
          description:
            'The SSH public key associated with the user in AWS CodeStar. This is the public portion of the public/private keypair the user can use to access project resources if a project owner allows the user remote access to those resources.',
        }),
    )
    .exactOptional(),
  createdTimestamp: z
    .intersection(
      CreatedTimestampSchema,
      z.any().meta({ description: 'The date the user profile was created, in timestamp format.' }),
    )
    .exactOptional(),
  lastModifiedTimestamp: z
    .intersection(
      LastModifiedTimestampSchema,
      z
        .any()
        .meta({ description: 'The date the user profile was last modified, in timestamp format.' }),
    )
    .exactOptional(),
})

export type UpdateUserProfileResultSchema = z.infer<typeof UpdateUserProfileResultSchema>

export const UpdateUserProfileRequestSchema = z.object({
  userArn: z.intersection(
    UserArnSchema,
    z
      .any()
      .meta({
        description:
          'The name that will be displayed as the friendly name for the user in AWS CodeStar.',
      }),
  ),
  displayName: z
    .intersection(
      UserProfileDisplayNameSchema,
      z
        .any()
        .meta({
          description:
            'The name that is displayed as the friendly name for the user in AWS CodeStar.',
        }),
    )
    .exactOptional(),
  emailAddress: z
    .intersection(
      EmailSchema,
      z
        .any()
        .meta({
          description:
            "The email address that is displayed as part of the user's profile in AWS CodeStar.",
        }),
    )
    .exactOptional(),
  sshPublicKey: z
    .intersection(
      SshPublicKeySchema,
      z
        .any()
        .meta({
          description:
            "The SSH public key associated with the user in AWS CodeStar. If a project owner allows the user remote access to project resources, this public key will be used along with the user's private key for SSH access.",
        }),
    )
    .exactOptional(),
})

export type UpdateUserProfileRequestSchema = z.infer<typeof UpdateUserProfileRequestSchema>

export const TemplateParameterKeySchema = z
  .string()
  .regex(/^\S(.*\S)?$/)
  .min(1)
  .max(30)

export type TemplateParameterKeySchema = z.infer<typeof TemplateParameterKeySchema>
