import * as v from 'valibot'

export const ApprovalRuleTemplateNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ApprovalRuleTemplateNameSchema = v.InferOutput<typeof ApprovalRuleTemplateNameSchema>

export const RepositoryNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w\.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type RepositoryNameSchema = v.InferOutput<typeof RepositoryNameSchema>

export const AssociateApprovalRuleTemplateWithRepositoryInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(v.any(), v.description('The name for the approval rule template. ')),
  ]),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository that you want to associate with the template.'),
    ),
  ]),
})

export type AssociateApprovalRuleTemplateWithRepositoryInputSchema = v.InferOutput<
  typeof AssociateApprovalRuleTemplateWithRepositoryInputSchema
>

export const ApprovalRuleTemplateNameRequiredExceptionSchema = v.any()

export type ApprovalRuleTemplateNameRequiredExceptionSchema = v.InferOutput<
  typeof ApprovalRuleTemplateNameRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateNameExceptionSchema = v.any()

export type InvalidApprovalRuleTemplateNameExceptionSchema = v.InferOutput<
  typeof InvalidApprovalRuleTemplateNameExceptionSchema
>

export const ApprovalRuleTemplateDoesNotExistExceptionSchema = v.any()

export type ApprovalRuleTemplateDoesNotExistExceptionSchema = v.InferOutput<
  typeof ApprovalRuleTemplateDoesNotExistExceptionSchema
>

export const MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = v.any()

export type MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = v.InferOutput<
  typeof MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema
>

export const RepositoryNameRequiredExceptionSchema = v.any()

export type RepositoryNameRequiredExceptionSchema = v.InferOutput<
  typeof RepositoryNameRequiredExceptionSchema
>

export const InvalidRepositoryNameExceptionSchema = v.any()

export type InvalidRepositoryNameExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryNameExceptionSchema
>

export const RepositoryDoesNotExistExceptionSchema = v.any()

export type RepositoryDoesNotExistExceptionSchema = v.InferOutput<
  typeof RepositoryDoesNotExistExceptionSchema
>

export const EncryptionIntegrityChecksFailedExceptionSchema = v.any()

export type EncryptionIntegrityChecksFailedExceptionSchema = v.InferOutput<
  typeof EncryptionIntegrityChecksFailedExceptionSchema
>

export const EncryptionKeyAccessDeniedExceptionSchema = v.any()

export type EncryptionKeyAccessDeniedExceptionSchema = v.InferOutput<
  typeof EncryptionKeyAccessDeniedExceptionSchema
>

export const EncryptionKeyDisabledExceptionSchema = v.any()

export type EncryptionKeyDisabledExceptionSchema = v.InferOutput<
  typeof EncryptionKeyDisabledExceptionSchema
>

export const EncryptionKeyNotFoundExceptionSchema = v.any()

export type EncryptionKeyNotFoundExceptionSchema = v.InferOutput<
  typeof EncryptionKeyNotFoundExceptionSchema
>

export const EncryptionKeyUnavailableExceptionSchema = v.any()

export type EncryptionKeyUnavailableExceptionSchema = v.InferOutput<
  typeof EncryptionKeyUnavailableExceptionSchema
>

export const RepositoryNameListSchema = v.array(RepositoryNameSchema)

export type RepositoryNameListSchema = v.InferOutput<typeof RepositoryNameListSchema>

export const ErrorCodeSchema = v.string()

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository where the association was not made.'),
        ),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An error code that specifies whether the repository name was not valid or not found.',
          ),
        ),
      ]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'An error message that provides details about why the repository name was not found or not valid.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns information about errors in a BatchAssociateApprovalRuleTemplateWithRepositories operation.',
  ),
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = v.array(
  BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = v.object({
  associatedRepositoryNames: v.intersect([
    RepositoryNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of names of the repositories that have been associated with the template.',
      ),
    ),
  ]),
  errors: v.intersect([
    BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of any errors that might have occurred while attempting to create the association between the template and the repositories.',
      ),
    ),
  ]),
})

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the template you want to associate with one or more repositories.',
      ),
    ),
  ]),
  repositoryNames: v.intersect([
    RepositoryNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The names of the repositories you want to associate with the template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
      ),
    ),
  ]),
})

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema
>

export const RepositoryNamesRequiredExceptionSchema = v.any()

export type RepositoryNamesRequiredExceptionSchema = v.InferOutput<
  typeof RepositoryNamesRequiredExceptionSchema
>

export const MaximumRepositoryNamesExceededExceptionSchema = v.any()

export type MaximumRepositoryNamesExceededExceptionSchema = v.InferOutput<
  typeof MaximumRepositoryNamesExceededExceptionSchema
>

export const PathSchema = v.string()

export type PathSchema = v.InferOutput<typeof PathSchema>

export const FileSizeSchema = v.pipe(v.number(), v.integer())

export type FileSizeSchema = v.InferOutput<typeof FileSizeSchema>

export const FileSizesSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        FileSizeSchema,
        v.pipe(
          v.any(),
          v.description('The size of a file in the source of a merge or pull request.'),
        ),
      ]),
      destination: v.intersect([
        FileSizeSchema,
        v.pipe(
          v.any(),
          v.description('The size of a file in the destination of a merge or pull request.'),
        ),
      ]),
      base: v.intersect([
        FileSizeSchema,
        v.pipe(
          v.any(),
          v.description('The size of a file in the base of a merge or pull request.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the size of files in a merge or pull request.'),
)

export type FileSizesSchema = v.InferOutput<typeof FileSizesSchema>

export const FileModeTypeEnumSchema = v.picklist(['EXECUTABLE', 'NORMAL', 'SYMLINK'])

export type FileModeTypeEnumSchema = v.InferOutput<typeof FileModeTypeEnumSchema>

export const FileModesSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description('The file mode of a file in the source of a merge or pull request.'),
        ),
      ]),
      destination: v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description('The file mode of a file in the destination of a merge or pull request.'),
        ),
      ]),
      base: v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description('The file mode of a file in the base of a merge or pull request.'),
        ),
      ]),
    }),
  ),
  v.description('Information about file modes in a merge or pull request.'),
)

export type FileModesSchema = v.InferOutput<typeof FileModesSchema>

export const ObjectTypeEnumSchema = v.picklist(['FILE', 'DIRECTORY', 'GIT_LINK', 'SYMBOLIC_LINK'])

export type ObjectTypeEnumSchema = v.InferOutput<typeof ObjectTypeEnumSchema>

export const ObjectTypesSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        ObjectTypeEnumSchema,
        v.pipe(v.any(), v.description('The type of the object in the source branch.')),
      ]),
      destination: v.intersect([
        ObjectTypeEnumSchema,
        v.pipe(v.any(), v.description('The type of the object in the destination branch.')),
      ]),
      base: v.intersect([
        ObjectTypeEnumSchema,
        v.pipe(v.any(), v.description('The type of the object in the base commit of the merge.')),
      ]),
    }),
  ),
  v.description('Information about the type of an object in a merge operation.'),
)

export type ObjectTypesSchema = v.InferOutput<typeof ObjectTypesSchema>

export const NumberOfConflictsSchema = v.pipe(v.number(), v.integer())

export type NumberOfConflictsSchema = v.InferOutput<typeof NumberOfConflictsSchema>

export const CapitalBooleanSchema = v.boolean()

export type CapitalBooleanSchema = v.InferOutput<typeof CapitalBooleanSchema>

export const IsBinaryFileSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        CapitalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The binary or non-binary status of file in the source of a merge or pull request.',
          ),
        ),
      ]),
      destination: v.intersect([
        CapitalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The binary or non-binary status of a file in the destination of a merge or pull request.',
          ),
        ),
      ]),
      base: v.intersect([
        CapitalBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The binary or non-binary status of a file in the base of a merge or pull request.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about whether a file is binary or textual in a merge or pull request operation.',
  ),
)

export type IsBinaryFileSchema = v.InferOutput<typeof IsBinaryFileSchema>

export const IsContentConflictSchema = v.boolean()

export type IsContentConflictSchema = v.InferOutput<typeof IsContentConflictSchema>

export const IsFileModeConflictSchema = v.boolean()

export type IsFileModeConflictSchema = v.InferOutput<typeof IsFileModeConflictSchema>

export const IsObjectTypeConflictSchema = v.boolean()

export type IsObjectTypeConflictSchema = v.InferOutput<typeof IsObjectTypeConflictSchema>

export const ChangeTypeEnumSchema = v.picklist(['A', 'M', 'D'])

export type ChangeTypeEnumSchema = v.InferOutput<typeof ChangeTypeEnumSchema>

export const MergeOperationsSchema = v.pipe(
  v.partial(
    v.object({
      source: v.intersect([
        ChangeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The operation (add, modify, or delete) on a file in the source of a merge or pull request.',
          ),
        ),
      ]),
      destination: v.intersect([
        ChangeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description('The operation on a file in the destination of a merge or pull request.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the file operation conflicts in a merge operation.'),
)

export type MergeOperationsSchema = v.InferOutput<typeof MergeOperationsSchema>

export const ConflictMetadataSchema = v.pipe(
  v.partial(
    v.object({
      filePath: v.intersect([
        PathSchema,
        v.pipe(v.any(), v.description('The path of the file that contains conflicts.')),
      ]),
      fileSizes: v.intersect([
        FileSizesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file sizes of the file in the source, destination, and base of the merge.',
          ),
        ),
      ]),
      fileModes: v.intersect([
        FileModesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file modes of the file in the source, destination, and base of the merge.',
          ),
        ),
      ]),
      objectTypes: v.intersect([
        ObjectTypesSchema,
        v.pipe(
          v.any(),
          v.description('Information about any object type conflicts in a merge operation.'),
        ),
      ]),
      numberOfConflicts: v.intersect([
        NumberOfConflictsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of conflicts, including both hunk conflicts and metadata conflicts.',
          ),
        ),
      ]),
      isBinaryFile: v.intersect([
        IsBinaryFileSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value (true or false) indicating whether the file is binary or textual in the source, destination, and base of the merge.',
          ),
        ),
      ]),
      contentConflict: v.intersect([
        IsContentConflictSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value indicating whether there are conflicts in the content of a file.',
          ),
        ),
      ]),
      fileModeConflict: v.intersect([
        IsFileModeConflictSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value indicating whether there are conflicts in the file mode of a file.',
          ),
        ),
      ]),
      objectTypeConflict: v.intersect([
        IsObjectTypeConflictSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value (true or false) indicating whether there are conflicts between the branches in the object type of a file, folder, or submodule.',
          ),
        ),
      ]),
      mergeOperations: v.intersect([
        MergeOperationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether an add, modify, or delete operation caused the conflict between the source and destination of the merge.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the metadata for a conflict in a merge operation.'),
)

export type ConflictMetadataSchema = v.InferOutput<typeof ConflictMetadataSchema>

export const IsHunkConflictSchema = v.boolean()

export type IsHunkConflictSchema = v.InferOutput<typeof IsHunkConflictSchema>

export const LineNumberSchema = v.pipe(v.number(), v.integer())

export type LineNumberSchema = v.InferOutput<typeof LineNumberSchema>

export const HunkContentSchema = v.string()

export type HunkContentSchema = v.InferOutput<typeof HunkContentSchema>

export const MergeHunkDetailSchema = v.pipe(
  v.partial(
    v.object({
      startLine: v.intersect([
        LineNumberSchema,
        v.pipe(v.any(), v.description('The start position of the hunk in the merge result.')),
      ]),
      endLine: v.intersect([
        LineNumberSchema,
        v.pipe(v.any(), v.description('The end position of the hunk in the merge result.')),
      ]),
      hunkContent: v.intersect([
        HunkContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base-64 encoded content of the hunk merged region that might contain a conflict.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about the details of a merge hunk that contains a conflict in a merge or pull request operation.',
  ),
)

export type MergeHunkDetailSchema = v.InferOutput<typeof MergeHunkDetailSchema>

export const MergeHunkSchema = v.pipe(
  v.partial(
    v.object({
      isConflict: v.intersect([
        IsHunkConflictSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating whether a combination of hunks contains a conflict. Conflicts occur when the same file or the same lines in a file were modified in both the source and destination of a merge or pull request. Valid values include true, false, and null. True when the hunk represents a conflict and one or more files contains a line conflict. File mode conflicts in a merge do not set this to true.',
          ),
        ),
      ]),
      source: v.intersect([
        MergeHunkDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the merge hunk in the source of a merge or pull request.',
          ),
        ),
      ]),
      destination: v.intersect([
        MergeHunkDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the merge hunk in the destination of a merge or pull request.',
          ),
        ),
      ]),
      base: v.intersect([
        MergeHunkDetailSchema,
        v.pipe(
          v.any(),
          v.description('Information about the merge hunk in the base of a merge or pull request.'),
        ),
      ]),
    }),
  ),
  v.description('Information about merge hunks in a merge or pull request operation.'),
)

export type MergeHunkSchema = v.InferOutput<typeof MergeHunkSchema>

export const MergeHunksSchema = v.array(MergeHunkSchema)

export type MergeHunksSchema = v.InferOutput<typeof MergeHunksSchema>

export const ConflictSchema = v.pipe(
  v.partial(
    v.object({
      conflictMetadata: v.intersect([
        ConflictMetadataSchema,
        v.pipe(v.any(), v.description('Metadata about a conflict in a merge operation.')),
      ]),
      mergeHunks: v.intersect([
        MergeHunksSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of hunks that contain the differences between files or lines causing the conflict.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about conflicts in a merge operation.'),
)

export type ConflictSchema = v.InferOutput<typeof ConflictSchema>

export const ConflictsSchema = v.array(ConflictSchema)

export type ConflictsSchema = v.InferOutput<typeof ConflictsSchema>

export const NextTokenSchema = v.string()

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const ExceptionNameSchema = v.string()

export type ExceptionNameSchema = v.InferOutput<typeof ExceptionNameSchema>

export const MessageSchema = v.string()

export type MessageSchema = v.InferOutput<typeof MessageSchema>

export const BatchDescribeMergeConflictsErrorSchema = v.pipe(
  v.object({
    filePath: v.intersect([PathSchema, v.pipe(v.any(), v.description('The path to the file.'))]),
    exceptionName: v.intersect([
      ExceptionNameSchema,
      v.pipe(v.any(), v.description('The name of the exception.')),
    ]),
    message: v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The message provided by the exception.')),
    ]),
  }),
  v.description('Returns information about errors in a BatchDescribeMergeConflicts operation.'),
)

export type BatchDescribeMergeConflictsErrorSchema = v.InferOutput<
  typeof BatchDescribeMergeConflictsErrorSchema
>

export const BatchDescribeMergeConflictsErrorsSchema = v.array(
  BatchDescribeMergeConflictsErrorSchema,
)

export type BatchDescribeMergeConflictsErrorsSchema = v.InferOutput<
  typeof BatchDescribeMergeConflictsErrorsSchema
>

export const ObjectIdSchema = v.string()

export type ObjectIdSchema = v.InferOutput<typeof ObjectIdSchema>

export const BatchDescribeMergeConflictsOutputSchema = v.object({
  conflicts: v.intersect([
    ConflictsSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of conflicts for each file, including the conflict metadata and the hunks of the differences between the files.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  ),
  errors: v.optional(
    v.intersect([
      BatchDescribeMergeConflictsErrorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of any errors returned while describing the merge conflicts for each file.',
        ),
      ),
    ]),
  ),
  destinationCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  sourceCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  baseCommitId: v.optional(
    v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The commit ID of the merge base.')),
    ]),
  ),
})

export type BatchDescribeMergeConflictsOutputSchema = v.InferOutput<
  typeof BatchDescribeMergeConflictsOutputSchema
>

export const CommitNameSchema = v.string()

export type CommitNameSchema = v.InferOutput<typeof CommitNameSchema>

export const MergeOptionTypeEnumSchema = v.picklist([
  'FAST_FORWARD_MERGE',
  'SQUASH_MERGE',
  'THREE_WAY_MERGE',
])

export type MergeOptionTypeEnumSchema = v.InferOutput<typeof MergeOptionTypeEnumSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer())

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const FilePathsSchema = v.array(PathSchema)

export type FilePathsSchema = v.InferOutput<typeof FilePathsSchema>

export const ConflictDetailLevelTypeEnumSchema = v.picklist(['FILE_LEVEL', 'LINE_LEVEL'])

export type ConflictDetailLevelTypeEnumSchema = v.InferOutput<
  typeof ConflictDetailLevelTypeEnumSchema
>

export const ConflictResolutionStrategyTypeEnumSchema = v.picklist([
  'NONE',
  'ACCEPT_SOURCE',
  'ACCEPT_DESTINATION',
  'AUTOMERGE',
])

export type ConflictResolutionStrategyTypeEnumSchema = v.InferOutput<
  typeof ConflictResolutionStrategyTypeEnumSchema
>

export const BatchDescribeMergeConflictsInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository that contains the merge conflicts you want to review.',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  mergeOption: v.intersect([
    MergeOptionTypeEnumSchema,
    v.pipe(
      v.any(),
      v.description('The merge option or strategy you want to use to merge the code.'),
    ),
  ]),
  maxMergeHunks: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of merge hunks to include in the output.')),
    ]),
  ),
  maxConflictFiles: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of files to include in the output.')),
    ]),
  ),
  filePaths: v.optional(
    v.intersect([
      FilePathsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The path of the target files used to describe the conflicts. If not specified, the default is all conflict files.',
        ),
      ),
    ]),
  ),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type BatchDescribeMergeConflictsInputSchema = v.InferOutput<
  typeof BatchDescribeMergeConflictsInputSchema
>

export const MergeOptionRequiredExceptionSchema = v.any()

export type MergeOptionRequiredExceptionSchema = v.InferOutput<
  typeof MergeOptionRequiredExceptionSchema
>

export const InvalidMergeOptionExceptionSchema = v.any()

export type InvalidMergeOptionExceptionSchema = v.InferOutput<
  typeof InvalidMergeOptionExceptionSchema
>

export const InvalidContinuationTokenExceptionSchema = v.any()

export type InvalidContinuationTokenExceptionSchema = v.InferOutput<
  typeof InvalidContinuationTokenExceptionSchema
>

export const CommitRequiredExceptionSchema = v.any()

export type CommitRequiredExceptionSchema = v.InferOutput<typeof CommitRequiredExceptionSchema>

export const CommitDoesNotExistExceptionSchema = v.any()

export type CommitDoesNotExistExceptionSchema = v.InferOutput<
  typeof CommitDoesNotExistExceptionSchema
>

export const InvalidCommitExceptionSchema = v.any()

export type InvalidCommitExceptionSchema = v.InferOutput<typeof InvalidCommitExceptionSchema>

export const TipsDivergenceExceededExceptionSchema = v.any()

export type TipsDivergenceExceededExceptionSchema = v.InferOutput<
  typeof TipsDivergenceExceededExceptionSchema
>

export const InvalidMaxConflictFilesExceptionSchema = v.any()

export type InvalidMaxConflictFilesExceptionSchema = v.InferOutput<
  typeof InvalidMaxConflictFilesExceptionSchema
>

export const InvalidMaxMergeHunksExceptionSchema = v.any()

export type InvalidMaxMergeHunksExceptionSchema = v.InferOutput<
  typeof InvalidMaxMergeHunksExceptionSchema
>

export const InvalidConflictDetailLevelExceptionSchema = v.any()

export type InvalidConflictDetailLevelExceptionSchema = v.InferOutput<
  typeof InvalidConflictDetailLevelExceptionSchema
>

export const InvalidConflictResolutionStrategyExceptionSchema = v.any()

export type InvalidConflictResolutionStrategyExceptionSchema = v.InferOutput<
  typeof InvalidConflictResolutionStrategyExceptionSchema
>

export const MaximumFileContentToLoadExceededExceptionSchema = v.any()

export type MaximumFileContentToLoadExceededExceptionSchema = v.InferOutput<
  typeof MaximumFileContentToLoadExceededExceptionSchema
>

export const MaximumItemsToCompareExceededExceptionSchema = v.any()

export type MaximumItemsToCompareExceededExceptionSchema = v.InferOutput<
  typeof MaximumItemsToCompareExceededExceptionSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository where the association with the template was not able to be removed.',
          ),
        ),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An error code that specifies whether the repository name was not valid or not found.',
          ),
        ),
      ]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'An error message that provides details about why the repository name was either not found or not valid.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns information about errors in a BatchDisassociateApprovalRuleTemplateFromRepositories operation.',
  ),
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = v.array(
  BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = v.object({
  disassociatedRepositoryNames: v.intersect([
    RepositoryNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of repository names that have had their association with the template removed.',
      ),
    ),
  ]),
  errors: v.intersect([
    BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of any errors that might have occurred while attempting to remove the association between the template and the repositories.',
      ),
    ),
  ]),
})

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the template that you want to disassociate from one or more repositories.',
      ),
    ),
  ]),
  repositoryNames: v.intersect([
    RepositoryNameListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The repository names that you want to disassociate from the approval rule template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
      ),
    ),
  ]),
})

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema
>

export const ParentListSchema = v.array(ObjectIdSchema)

export type ParentListSchema = v.InferOutput<typeof ParentListSchema>

export const NameSchema = v.string()

export type NameSchema = v.InferOutput<typeof NameSchema>

export const EmailSchema = v.string()

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const DateSchema = v.string()

export type DateSchema = v.InferOutput<typeof DateSchema>

export const UserInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the user who made the specified commit.')),
      ]),
      email: v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description('The email address associated with the user who made the commit, if any.'),
        ),
      ]),
      date: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the specified commit was commited, in timestamp format with GMT offset.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the user who made a specified commit.'),
)

export type UserInfoSchema = v.InferOutput<typeof UserInfoSchema>

export const AdditionalDataSchema = v.string()

export type AdditionalDataSchema = v.InferOutput<typeof AdditionalDataSchema>

export const CommitSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The full SHA ID of the specified commit. ')),
      ]),
      treeId: v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('Tree information for the specified commit.')),
      ]),
      parents: v.intersect([
        ParentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of parent commits for the specified commit. Each parent commit ID is the full commit ID.',
          ),
        ),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The commit message associated with the specified commit.')),
      ]),
      author: v.intersect([
        UserInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the author of the specified commit. Information includes the date in timestamp format with GMT offset, the name of the author, and the email address for the author, as configured in Git.',
          ),
        ),
      ]),
      committer: v.intersect([
        UserInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Information about the person who committed the specified commit, also known as the committer. Information includes the date in timestamp format with GMT offset, the name of the committer, and the email address for the committer, as configured in Git.</p> <p>For more information about the difference between an author and a committer in Git, see <a href="http://git-scm.com/book/ch2-3.html">Viewing the Commit History</a> in Pro Git by Scott Chacon and Ben Straub.</p>',
          ),
        ),
      ]),
      additionalData: v.intersect([
        AdditionalDataSchema,
        v.pipe(v.any(), v.description('Any other data associated with the specified commit.')),
      ]),
    }),
  ),
  v.description('Returns information about a specific commit.'),
)

export type CommitSchema = v.InferOutput<typeof CommitSchema>

export const CommitObjectsListSchema = v.array(CommitSchema)

export type CommitObjectsListSchema = v.InferOutput<typeof CommitObjectsListSchema>

export const BatchGetCommitsErrorSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('A commit ID that either could not be found or was not in a valid format.'),
        ),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An error code that specifies whether the commit ID was not valid or not found.',
          ),
        ),
      ]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'An error message that provides detail about why the commit ID either was not found or was not valid.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about errors in a BatchGetCommits operation.'),
)

export type BatchGetCommitsErrorSchema = v.InferOutput<typeof BatchGetCommitsErrorSchema>

export const BatchGetCommitsErrorsListSchema = v.array(BatchGetCommitsErrorSchema)

export type BatchGetCommitsErrorsListSchema = v.InferOutput<typeof BatchGetCommitsErrorsListSchema>

export const BatchGetCommitsOutputSchema = v.partial(
  v.object({
    commits: v.intersect([
      CommitObjectsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of commit data type objects, each of which contains information about a specified commit.',
        ),
      ),
    ]),
    errors: v.intersect([
      BatchGetCommitsErrorsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns any commit IDs for which information could not be found. For example, if one of the commit IDs was a shortened SHA ID or that commit was not found in the specified repository, the ID returns an error object with more information.',
        ),
      ),
    ]),
  }),
)

export type BatchGetCommitsOutputSchema = v.InferOutput<typeof BatchGetCommitsOutputSchema>

export const CommitIdsInputListSchema = v.array(ObjectIdSchema)

export type CommitIdsInputListSchema = v.InferOutput<typeof CommitIdsInputListSchema>

export const BatchGetCommitsInputSchema = v.object({
  commitIds: v.intersect([
    CommitIdsInputListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The full commit IDs of the commits to get information about.</p> <note> <p>You must supply the full SHA IDs of each commit. You cannot use shortened SHA IDs.</p> </note>',
      ),
    ),
  ]),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository that contains the commits.')),
  ]),
})

export type BatchGetCommitsInputSchema = v.InferOutput<typeof BatchGetCommitsInputSchema>

export const CommitIdsListRequiredExceptionSchema = v.any()

export type CommitIdsListRequiredExceptionSchema = v.InferOutput<
  typeof CommitIdsListRequiredExceptionSchema
>

export const CommitIdsLimitExceededExceptionSchema = v.any()

export type CommitIdsLimitExceededExceptionSchema = v.InferOutput<
  typeof CommitIdsLimitExceededExceptionSchema
>

export const AccountIdSchema = v.string()

export type AccountIdSchema = v.InferOutput<typeof AccountIdSchema>

export const RepositoryIdSchema = v.string()

export type RepositoryIdSchema = v.InferOutput<typeof RepositoryIdSchema>

export const RepositoryDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(1000))

export type RepositoryDescriptionSchema = v.InferOutput<typeof RepositoryDescriptionSchema>

export const BranchNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type BranchNameSchema = v.InferOutput<typeof BranchNameSchema>

export const LastModifiedDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModifiedDateSchema = v.InferOutput<typeof LastModifiedDateSchema>

export const CreationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreationDateSchema = v.InferOutput<typeof CreationDateSchema>

export const CloneUrlHttpSchema = v.string()

export type CloneUrlHttpSchema = v.InferOutput<typeof CloneUrlHttpSchema>

export const CloneUrlSshSchema = v.string()

export type CloneUrlSshSchema = v.InferOutput<typeof CloneUrlSshSchema>

export const ArnSchema = v.string()

export type ArnSchema = v.InferOutput<typeof ArnSchema>

export const RepositoryMetadataSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.intersect([
        AccountIdSchema,
        v.pipe(v.any(), v.description('The ID of the AWS account associated with the repository.')),
      ]),
      repositoryId: v.intersect([
        RepositoryIdSchema,
        v.pipe(v.any(), v.description('The ID of the repository.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description("The repository's name.")),
      ]),
      repositoryDescription: v.intersect([
        RepositoryDescriptionSchema,
        v.pipe(v.any(), v.description('A comment or description about the repository.')),
      ]),
      defaultBranch: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description("The repository's default branch name.")),
      ]),
      lastModifiedDate: v.intersect([
        LastModifiedDateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the repository was last modified, in timestamp format.'),
        ),
      ]),
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the repository was created, in timestamp format.'),
        ),
      ]),
      cloneUrlHttp: v.intersect([
        CloneUrlHttpSchema,
        v.pipe(v.any(), v.description('The URL to use for cloning the repository over HTTPS.')),
      ]),
      cloneUrlSsh: v.intersect([
        CloneUrlSshSchema,
        v.pipe(v.any(), v.description('The URL to use for cloning the repository over SSH.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the repository.')),
      ]),
    }),
  ),
  v.description('Information about a repository.'),
)

export type RepositoryMetadataSchema = v.InferOutput<typeof RepositoryMetadataSchema>

export const RepositoryMetadataListSchema = v.array(RepositoryMetadataSchema)

export type RepositoryMetadataListSchema = v.InferOutput<typeof RepositoryMetadataListSchema>

export const RepositoryNotFoundListSchema = v.array(RepositoryNameSchema)

export type RepositoryNotFoundListSchema = v.InferOutput<typeof RepositoryNotFoundListSchema>

export const BatchGetRepositoriesOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositories: v.intersect([
        RepositoryMetadataListSchema,
        v.pipe(
          v.any(),
          v.description('A list of repositories returned by the batch get repositories operation.'),
        ),
      ]),
      repositoriesNotFound: v.intersect([
        RepositoryNotFoundListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of repository names for which information could not be found.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a batch get repositories operation.'),
)

export type BatchGetRepositoriesOutputSchema = v.InferOutput<
  typeof BatchGetRepositoriesOutputSchema
>

export const BatchGetRepositoriesInputSchema = v.pipe(
  v.object({
    repositoryNames: v.intersect([
      RepositoryNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The names of the repositories to get information about.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of a batch get repositories operation.'),
)

export type BatchGetRepositoriesInputSchema = v.InferOutput<typeof BatchGetRepositoriesInputSchema>

export const ApprovalRuleTemplateIdSchema = v.string()

export type ApprovalRuleTemplateIdSchema = v.InferOutput<typeof ApprovalRuleTemplateIdSchema>

export const ApprovalRuleTemplateDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1000),
)

export type ApprovalRuleTemplateDescriptionSchema = v.InferOutput<
  typeof ApprovalRuleTemplateDescriptionSchema
>

export const ApprovalRuleTemplateContentSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(3000),
)

export type ApprovalRuleTemplateContentSchema = v.InferOutput<
  typeof ApprovalRuleTemplateContentSchema
>

export const RuleContentSha256Schema = v.string()

export type RuleContentSha256Schema = v.InferOutput<typeof RuleContentSha256Schema>

export const ApprovalRuleTemplateSchema = v.pipe(
  v.partial(
    v.object({
      approvalRuleTemplateId: v.intersect([
        ApprovalRuleTemplateIdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the approval rule template.')),
      ]),
      approvalRuleTemplateName: v.intersect([
        ApprovalRuleTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the approval rule template.')),
      ]),
      approvalRuleTemplateDescription: v.intersect([
        ApprovalRuleTemplateDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the approval rule template.')),
      ]),
      approvalRuleTemplateContent: v.intersect([
        ApprovalRuleTemplateContentSchema,
        v.pipe(v.any(), v.description('The content of the approval rule template.')),
      ]),
      ruleContentSha256: v.intersect([
        RuleContentSha256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The SHA-256 hash signature for the content of the approval rule template.',
          ),
        ),
      ]),
      lastModifiedDate: v.intersect([
        LastModifiedDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the approval rule template was most recently changed, in timestamp format.',
          ),
        ),
      ]),
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description('The date the approval rule template was created, in timestamp format.'),
        ),
      ]),
      lastModifiedUser: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule template.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about an approval rule template.'),
)

export type ApprovalRuleTemplateSchema = v.InferOutput<typeof ApprovalRuleTemplateSchema>

export const CreateApprovalRuleTemplateOutputSchema = v.object({
  approvalRuleTemplate: v.intersect([
    ApprovalRuleTemplateSchema,
    v.pipe(
      v.any(),
      v.description('The content and structure of the created approval rule template.'),
    ),
  ]),
})

export type CreateApprovalRuleTemplateOutputSchema = v.InferOutput<
  typeof CreateApprovalRuleTemplateOutputSchema
>

export const CreateApprovalRuleTemplateInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the approval rule template. Provide descriptive names, because this name is applied to the approval rules created automatically in associated repositories.',
      ),
    ),
  ]),
  approvalRuleTemplateContent: v.intersect([
    ApprovalRuleTemplateContentSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The content of the approval rule that is created on pull requests in associated repositories. If you specify one or more destination references (branches), approval rules are created in an associated repository only if their destination references (branches) match those specified in the template.</p> <note> <p>When you create the content of the approval rule template, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
      ),
    ),
  ]),
  approvalRuleTemplateDescription: v.optional(
    v.intersect([
      ApprovalRuleTemplateDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The description of the approval rule template. Consider providing a description that explains what this template does and when it might be appropriate to associate it with repositories.',
        ),
      ),
    ]),
  ),
})

export type CreateApprovalRuleTemplateInputSchema = v.InferOutput<
  typeof CreateApprovalRuleTemplateInputSchema
>

export const ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = v.any()

export type ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ApprovalRuleTemplateNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleTemplateContentRequiredExceptionSchema = v.any()

export type ApprovalRuleTemplateContentRequiredExceptionSchema = v.InferOutput<
  typeof ApprovalRuleTemplateContentRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateContentExceptionSchema = v.any()

export type InvalidApprovalRuleTemplateContentExceptionSchema = v.InferOutput<
  typeof InvalidApprovalRuleTemplateContentExceptionSchema
>

export const InvalidApprovalRuleTemplateDescriptionExceptionSchema = v.any()

export type InvalidApprovalRuleTemplateDescriptionExceptionSchema = v.InferOutput<
  typeof InvalidApprovalRuleTemplateDescriptionExceptionSchema
>

export const NumberOfRuleTemplatesExceededExceptionSchema = v.any()

export type NumberOfRuleTemplatesExceededExceptionSchema = v.InferOutput<
  typeof NumberOfRuleTemplatesExceededExceptionSchema
>

export const CommitIdSchema = v.string()

export type CommitIdSchema = v.InferOutput<typeof CommitIdSchema>

export const CreateBranchInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository in which you want to create the new branch.'),
      ),
    ]),
    branchName: v.intersect([
      BranchNameSchema,
      v.pipe(v.any(), v.description('The name of the new branch to create.')),
    ]),
    commitId: v.intersect([
      CommitIdSchema,
      v.pipe(v.any(), v.description('The ID of the commit to point the new branch to.')),
    ]),
  }),
  v.description('Represents the input of a create branch operation.'),
)

export type CreateBranchInputSchema = v.InferOutput<typeof CreateBranchInputSchema>

export const BranchNameRequiredExceptionSchema = v.any()

export type BranchNameRequiredExceptionSchema = v.InferOutput<
  typeof BranchNameRequiredExceptionSchema
>

export const BranchNameExistsExceptionSchema = v.any()

export type BranchNameExistsExceptionSchema = v.InferOutput<typeof BranchNameExistsExceptionSchema>

export const InvalidBranchNameExceptionSchema = v.any()

export type InvalidBranchNameExceptionSchema = v.InferOutput<
  typeof InvalidBranchNameExceptionSchema
>

export const CommitIdRequiredExceptionSchema = v.any()

export type CommitIdRequiredExceptionSchema = v.InferOutput<typeof CommitIdRequiredExceptionSchema>

export const InvalidCommitIdExceptionSchema = v.any()

export type InvalidCommitIdExceptionSchema = v.InferOutput<typeof InvalidCommitIdExceptionSchema>

export const FileMetadataSchema = v.pipe(
  v.partial(
    v.object({
      absolutePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full path to the file to be added or updated, including the name of the file.',
          ),
        ),
      ]),
      blobId: v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The blob ID that contains the file information.')),
      ]),
      fileMode: v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A file to be added, updated, or deleted as part of a commit.'),
)

export type FileMetadataSchema = v.InferOutput<typeof FileMetadataSchema>

export const FilesMetadataSchema = v.array(FileMetadataSchema)

export type FilesMetadataSchema = v.InferOutput<typeof FilesMetadataSchema>

export const CreateCommitOutputSchema = v.partial(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit that contains your committed file changes.',
        ),
      ),
    ]),
    treeId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full SHA-1 pointer of the tree information for the commit that contains the commited file changes.',
        ),
      ),
    ]),
    filesAdded: v.intersect([
      FilesMetadataSchema,
      v.pipe(v.any(), v.description('The files added as part of the committed file changes.')),
    ]),
    filesUpdated: v.intersect([
      FilesMetadataSchema,
      v.pipe(v.any(), v.description('The files updated as part of the commited file changes.')),
    ]),
    filesDeleted: v.intersect([
      FilesMetadataSchema,
      v.pipe(v.any(), v.description('The files deleted as part of the committed file changes.')),
    ]),
  }),
)

export type CreateCommitOutputSchema = v.InferOutput<typeof CreateCommitOutputSchema>

export const KeepEmptyFoldersSchema = v.boolean()

export type KeepEmptyFoldersSchema = v.InferOutput<typeof KeepEmptyFoldersSchema>

export const FileContentSchema = v.pipe(v.string(), v.maxCodePoints(6291456))

export type FileContentSchema = v.InferOutput<typeof FileContentSchema>

export const IsMoveSchema = v.boolean()

export type IsMoveSchema = v.InferOutput<typeof IsMoveSchema>

export const SourceFileSpecifierSchema = v.pipe(
  v.object({
    filePath: v.intersect([
      PathSchema,
      v.pipe(v.any(), v.description('The full path to the file, including the name of the file.')),
    ]),
    isMove: v.optional(
      v.intersect([
        IsMoveSchema,
        v.pipe(v.any(), v.description('Whether to remove the source file from the parent commit.')),
      ]),
    ),
  }),
  v.description('Information about a source file that is part of changes made in a commit.'),
)

export type SourceFileSpecifierSchema = v.InferOutput<typeof SourceFileSpecifierSchema>

export const PutFileEntrySchema = v.pipe(
  v.object({
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full path to the file in the repository, including the name of the file.',
        ),
      ),
    ]),
    fileMode: v.optional(
      v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
          ),
        ),
      ]),
    ),
    fileContent: v.optional(
      v.intersect([
        FileContentSchema,
        v.pipe(
          v.any(),
          v.description('The content of the file, if a source file is not specified.'),
        ),
      ]),
    ),
    sourceFile: v.optional(
      v.intersect([
        SourceFileSpecifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name and full path of the file that contains the changes you want to make as part of the commit, if you are not providing the file content directly.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Information about a file added or updated as part of a commit.'),
)

export type PutFileEntrySchema = v.InferOutput<typeof PutFileEntrySchema>

export const PutFileEntriesSchema = v.array(PutFileEntrySchema)

export type PutFileEntriesSchema = v.InferOutput<typeof PutFileEntriesSchema>

export const DeleteFileEntrySchema = v.pipe(
  v.object({
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description('The full path of the file to be deleted, including the name of the file.'),
      ),
    ]),
  }),
  v.description('A file that is deleted as part of a commit.'),
)

export type DeleteFileEntrySchema = v.InferOutput<typeof DeleteFileEntrySchema>

export const DeleteFileEntriesSchema = v.array(DeleteFileEntrySchema)

export type DeleteFileEntriesSchema = v.InferOutput<typeof DeleteFileEntriesSchema>

export const SetFileModeEntrySchema = v.pipe(
  v.object({
    filePath: v.intersect([
      PathSchema,
      v.pipe(v.any(), v.description('The full path to the file, including the name of the file.')),
    ]),
    fileMode: v.intersect([
      FileModeTypeEnumSchema,
      v.pipe(v.any(), v.description('The file mode for the file.')),
    ]),
  }),
  v.description('Information about the file mode changes.'),
)

export type SetFileModeEntrySchema = v.InferOutput<typeof SetFileModeEntrySchema>

export const SetFileModeEntriesSchema = v.array(SetFileModeEntrySchema)

export type SetFileModeEntriesSchema = v.InferOutput<typeof SetFileModeEntriesSchema>

export const CreateCommitInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository where you create the commit.')),
  ]),
  branchName: v.intersect([
    BranchNameSchema,
    v.pipe(v.any(), v.description('The name of the branch where you create the commit.')),
  ]),
  parentCommitId: v.optional(
    v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the commit that is the parent of the commit you create. Not required if this is an empty repository.',
        ),
      ),
    ]),
  ),
  authorName: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(v.any(), v.description('The email address of the person who created the commit.')),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit message you want to include in the commit. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
        ),
      ),
    ]),
  ),
  keepEmptyFolders: v.optional(
    v.intersect([
      KeepEmptyFoldersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a ..gitkeep file is created for empty folders. The default is false.',
        ),
      ),
    ]),
  ),
  putFiles: v.optional(
    v.intersect([
      PutFileEntriesSchema,
      v.pipe(v.any(), v.description('The files to add or update in this commit.')),
    ]),
  ),
  deleteFiles: v.optional(
    v.intersect([
      DeleteFileEntriesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The files to delete in this commit. These files still exist in earlier commits.',
        ),
      ),
    ]),
  ),
  setFileModes: v.optional(
    v.intersect([
      SetFileModeEntriesSchema,
      v.pipe(v.any(), v.description('The file modes to update for files in this commit.')),
    ]),
  ),
})

export type CreateCommitInputSchema = v.InferOutput<typeof CreateCommitInputSchema>

export const ParentCommitIdRequiredExceptionSchema = v.any()

export type ParentCommitIdRequiredExceptionSchema = v.InferOutput<
  typeof ParentCommitIdRequiredExceptionSchema
>

export const InvalidParentCommitIdExceptionSchema = v.any()

export type InvalidParentCommitIdExceptionSchema = v.InferOutput<
  typeof InvalidParentCommitIdExceptionSchema
>

export const ParentCommitDoesNotExistExceptionSchema = v.any()

export type ParentCommitDoesNotExistExceptionSchema = v.InferOutput<
  typeof ParentCommitDoesNotExistExceptionSchema
>

export const ParentCommitIdOutdatedExceptionSchema = v.any()

export type ParentCommitIdOutdatedExceptionSchema = v.InferOutput<
  typeof ParentCommitIdOutdatedExceptionSchema
>

export const BranchDoesNotExistExceptionSchema = v.any()

export type BranchDoesNotExistExceptionSchema = v.InferOutput<
  typeof BranchDoesNotExistExceptionSchema
>

export const BranchNameIsTagNameExceptionSchema = v.any()

export type BranchNameIsTagNameExceptionSchema = v.InferOutput<
  typeof BranchNameIsTagNameExceptionSchema
>

export const FileEntryRequiredExceptionSchema = v.any()

export type FileEntryRequiredExceptionSchema = v.InferOutput<
  typeof FileEntryRequiredExceptionSchema
>

export const MaximumFileEntriesExceededExceptionSchema = v.any()

export type MaximumFileEntriesExceededExceptionSchema = v.InferOutput<
  typeof MaximumFileEntriesExceededExceptionSchema
>

export const PutFileEntryConflictExceptionSchema = v.any()

export type PutFileEntryConflictExceptionSchema = v.InferOutput<
  typeof PutFileEntryConflictExceptionSchema
>

export const SourceFileOrContentRequiredExceptionSchema = v.any()

export type SourceFileOrContentRequiredExceptionSchema = v.InferOutput<
  typeof SourceFileOrContentRequiredExceptionSchema
>

export const FileContentAndSourceFileSpecifiedExceptionSchema = v.any()

export type FileContentAndSourceFileSpecifiedExceptionSchema = v.InferOutput<
  typeof FileContentAndSourceFileSpecifiedExceptionSchema
>

export const PathRequiredExceptionSchema = v.any()

export type PathRequiredExceptionSchema = v.InferOutput<typeof PathRequiredExceptionSchema>

export const InvalidPathExceptionSchema = v.any()

export type InvalidPathExceptionSchema = v.InferOutput<typeof InvalidPathExceptionSchema>

export const SamePathRequestExceptionSchema = v.any()

export type SamePathRequestExceptionSchema = v.InferOutput<typeof SamePathRequestExceptionSchema>

export const FileDoesNotExistExceptionSchema = v.any()

export type FileDoesNotExistExceptionSchema = v.InferOutput<typeof FileDoesNotExistExceptionSchema>

export const FileContentSizeLimitExceededExceptionSchema = v.any()

export type FileContentSizeLimitExceededExceptionSchema = v.InferOutput<
  typeof FileContentSizeLimitExceededExceptionSchema
>

export const FolderContentSizeLimitExceededExceptionSchema = v.any()

export type FolderContentSizeLimitExceededExceptionSchema = v.InferOutput<
  typeof FolderContentSizeLimitExceededExceptionSchema
>

export const InvalidDeletionParameterExceptionSchema = v.any()

export type InvalidDeletionParameterExceptionSchema = v.InferOutput<
  typeof InvalidDeletionParameterExceptionSchema
>

export const RestrictedSourceFileExceptionSchema = v.any()

export type RestrictedSourceFileExceptionSchema = v.InferOutput<
  typeof RestrictedSourceFileExceptionSchema
>

export const FileModeRequiredExceptionSchema = v.any()

export type FileModeRequiredExceptionSchema = v.InferOutput<typeof FileModeRequiredExceptionSchema>

export const InvalidFileModeExceptionSchema = v.any()

export type InvalidFileModeExceptionSchema = v.InferOutput<typeof InvalidFileModeExceptionSchema>

export const NameLengthExceededExceptionSchema = v.any()

export type NameLengthExceededExceptionSchema = v.InferOutput<
  typeof NameLengthExceededExceptionSchema
>

export const InvalidEmailExceptionSchema = v.any()

export type InvalidEmailExceptionSchema = v.InferOutput<typeof InvalidEmailExceptionSchema>

export const CommitMessageLengthExceededExceptionSchema = v.any()

export type CommitMessageLengthExceededExceptionSchema = v.InferOutput<
  typeof CommitMessageLengthExceededExceptionSchema
>

export const NoChangeExceptionSchema = v.any()

export type NoChangeExceptionSchema = v.InferOutput<typeof NoChangeExceptionSchema>

export const FileNameConflictsWithDirectoryNameExceptionSchema = v.any()

export type FileNameConflictsWithDirectoryNameExceptionSchema = v.InferOutput<
  typeof FileNameConflictsWithDirectoryNameExceptionSchema
>

export const DirectoryNameConflictsWithFileNameExceptionSchema = v.any()

export type DirectoryNameConflictsWithFileNameExceptionSchema = v.InferOutput<
  typeof DirectoryNameConflictsWithFileNameExceptionSchema
>

export const FilePathConflictsWithSubmodulePathExceptionSchema = v.any()

export type FilePathConflictsWithSubmodulePathExceptionSchema = v.InferOutput<
  typeof FilePathConflictsWithSubmodulePathExceptionSchema
>

export const PullRequestIdSchema = v.string()

export type PullRequestIdSchema = v.InferOutput<typeof PullRequestIdSchema>

export const TitleSchema = v.pipe(v.string(), v.maxCodePoints(150))

export type TitleSchema = v.InferOutput<typeof TitleSchema>

export const DescriptionSchema = v.pipe(v.string(), v.maxCodePoints(10240))

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const PullRequestStatusEnumSchema = v.picklist(['OPEN', 'CLOSED'])

export type PullRequestStatusEnumSchema = v.InferOutput<typeof PullRequestStatusEnumSchema>

export const ReferenceNameSchema = v.string()

export type ReferenceNameSchema = v.InferOutput<typeof ReferenceNameSchema>

export const IsMergedSchema = v.boolean()

export type IsMergedSchema = v.InferOutput<typeof IsMergedSchema>

export const MergeMetadataSchema = v.pipe(
  v.partial(
    v.object({
      isMerged: v.intersect([
        IsMergedSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the merge has been made.'),
        ),
      ]),
      mergedBy: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who merged the branches.'),
        ),
      ]),
      mergeCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(v.any(), v.description('The commit ID for the merge commit, if any.')),
      ]),
      mergeOption: v.intersect([
        MergeOptionTypeEnumSchema,
        v.pipe(v.any(), v.description('The merge strategy used in the merge.')),
      ]),
    }),
  ),
  v.description(
    'Returns information about a merge or potential merge between a source reference and a destination reference in a pull request.',
  ),
)

export type MergeMetadataSchema = v.InferOutput<typeof MergeMetadataSchema>

export const PullRequestTargetSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository that contains the pull request source and destination branches.',
          ),
        ),
      ]),
      sourceReference: v.intersect([
        ReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
          ),
        ),
      ]),
      destinationReference: v.intersect([
        ReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The branch of the repository where the pull request changes are merged. Also known as the destination branch. ',
          ),
        ),
      ]),
      destinationCommit: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID that is the tip of the destination branch. This is the commit where the pull request was or will be merged.',
          ),
        ),
      ]),
      sourceCommit: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the tip of the source branch used to create the pull request. If the pull request branch is updated by a push while the pull request is open, the commit ID changes to reflect the new tip of the branch.',
          ),
        ),
      ]),
      mergeBase: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
          ),
        ),
      ]),
      mergeMetadata: v.intersect([
        MergeMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns metadata about the state of the merge, including whether the merge has been made.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a pull request target.'),
)

export type PullRequestTargetSchema = v.InferOutput<typeof PullRequestTargetSchema>

export const PullRequestTargetListSchema = v.array(PullRequestTargetSchema)

export type PullRequestTargetListSchema = v.InferOutput<typeof PullRequestTargetListSchema>

export const ClientRequestTokenSchema = v.string()

export type ClientRequestTokenSchema = v.InferOutput<typeof ClientRequestTokenSchema>

export const RevisionIdSchema = v.string()

export type RevisionIdSchema = v.InferOutput<typeof RevisionIdSchema>

export const ApprovalRuleIdSchema = v.string()

export type ApprovalRuleIdSchema = v.InferOutput<typeof ApprovalRuleIdSchema>

export const ApprovalRuleNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type ApprovalRuleNameSchema = v.InferOutput<typeof ApprovalRuleNameSchema>

export const ApprovalRuleContentSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(3000),
)

export type ApprovalRuleContentSchema = v.InferOutput<typeof ApprovalRuleContentSchema>

export const OriginApprovalRuleTemplateSchema = v.pipe(
  v.partial(
    v.object({
      approvalRuleTemplateId: v.intersect([
        ApprovalRuleTemplateIdSchema,
        v.pipe(v.any(), v.description('The ID of the template that created the approval rule.')),
      ]),
      approvalRuleTemplateName: v.intersect([
        ApprovalRuleTemplateNameSchema,
        v.pipe(v.any(), v.description('The name of the template that created the approval rule.')),
      ]),
    }),
  ),
  v.description(
    'Returns information about the template that created the approval rule for a pull request.',
  ),
)

export type OriginApprovalRuleTemplateSchema = v.InferOutput<
  typeof OriginApprovalRuleTemplateSchema
>

export const ApprovalRuleSchema = v.pipe(
  v.partial(
    v.object({
      approvalRuleId: v.intersect([
        ApprovalRuleIdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the approval rule.')),
      ]),
      approvalRuleName: v.intersect([
        ApprovalRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the approval rule.')),
      ]),
      approvalRuleContent: v.intersect([
        ApprovalRuleContentSchema,
        v.pipe(v.any(), v.description('The content of the approval rule.')),
      ]),
      ruleContentSha256: v.intersect([
        RuleContentSha256Schema,
        v.pipe(
          v.any(),
          v.description('The SHA-256 hash signature for the content of the approval rule.'),
        ),
      ]),
      lastModifiedDate: v.intersect([
        LastModifiedDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date the approval rule was most recently changed, in timestamp format.',
          ),
        ),
      ]),
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description('The date the approval rule was created, in timestamp format.'),
        ),
      ]),
      lastModifiedUser: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule.',
          ),
        ),
      ]),
      originApprovalRuleTemplate: v.intersect([
        OriginApprovalRuleTemplateSchema,
        v.pipe(v.any(), v.description('The approval rule template used to create the rule.')),
      ]),
    }),
  ),
  v.description('Returns information about an approval rule.'),
)

export type ApprovalRuleSchema = v.InferOutput<typeof ApprovalRuleSchema>

export const ApprovalRulesListSchema = v.array(ApprovalRuleSchema)

export type ApprovalRulesListSchema = v.InferOutput<typeof ApprovalRulesListSchema>

export const PullRequestSchema = v.pipe(
  v.partial(
    v.object({
      pullRequestId: v.intersect([
        PullRequestIdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the pull request. ')),
      ]),
      title: v.intersect([
        TitleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-defined title of the pull request. This title is displayed in the list of pull requests to other repository users.',
          ),
        ),
      ]),
      description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user-defined description of the pull request. This description can be used to clarify what should be reviewed and other details of the request.',
          ),
        ),
      ]),
      lastActivityDate: v.intersect([
        LastModifiedDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The day and time of the last user or system activity on the pull request, in timestamp format.',
          ),
        ),
      ]),
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the pull request was originally created, in timestamp format.',
          ),
        ),
      ]),
      pullRequestStatus: v.intersect([
        PullRequestStatusEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the pull request. Pull request status can only change from <code>OPEN</code> to <code>CLOSED</code>.',
          ),
        ),
      ]),
      authorArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who created the pull request.'),
        ),
      ]),
      pullRequestTargets: v.intersect([
        PullRequestTargetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The targets of the pull request, including the source branch and destination branch for the pull request.',
          ),
        ),
      ]),
      clientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(v.any(), v.description('The system-generated revision ID for the pull request.')),
      ]),
      approvalRules: v.intersect([
        ApprovalRulesListSchema,
        v.pipe(v.any(), v.description('The approval rules applied to the pull request.')),
      ]),
    }),
  ),
  v.description('Returns information about a pull request.'),
)

export type PullRequestSchema = v.InferOutput<typeof PullRequestSchema>

export const CreatePullRequestOutputSchema = v.object({
  pullRequest: v.intersect([
    PullRequestSchema,
    v.pipe(v.any(), v.description('Information about the newly created pull request.')),
  ]),
})

export type CreatePullRequestOutputSchema = v.InferOutput<typeof CreatePullRequestOutputSchema>

export const TargetSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository that contains the pull request.')),
    ]),
    sourceReference: v.intersect([
      ReferenceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
        ),
      ),
    ]),
    destinationReference: v.optional(
      v.intersect([
        ReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The branch of the repository where the pull request changes are merged. Also known as the destination branch.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Returns information about a target for a pull request.'),
)

export type TargetSchema = v.InferOutput<typeof TargetSchema>

export const TargetListSchema = v.array(TargetSchema)

export type TargetListSchema = v.InferOutput<typeof TargetListSchema>

export const CreatePullRequestInputSchema = v.object({
  title: v.intersect([
    TitleSchema,
    v.pipe(
      v.any(),
      v.description(
        'The title of the pull request. This title is used to identify the pull request to other users in the repository.',
      ),
    ),
  ]),
  description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A description of the pull request.')),
    ]),
  ),
  targets: v.intersect([
    TargetListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The targets for the pull request, including the source of the code to be reviewed (the source branch) and the destination where the creator of the pull request intends the code to be merged after the pull request is closed (the destination branch).',
      ),
    ),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The AWS SDKs prepopulate client request tokens. If you are using an AWS SDK, an idempotency token is created for you.</p> </note>',
        ),
      ),
    ]),
  ),
})

export type CreatePullRequestInputSchema = v.InferOutput<typeof CreatePullRequestInputSchema>

export const ClientRequestTokenRequiredExceptionSchema = v.any()

export type ClientRequestTokenRequiredExceptionSchema = v.InferOutput<
  typeof ClientRequestTokenRequiredExceptionSchema
>

export const InvalidClientRequestTokenExceptionSchema = v.any()

export type InvalidClientRequestTokenExceptionSchema = v.InferOutput<
  typeof InvalidClientRequestTokenExceptionSchema
>

export const IdempotencyParameterMismatchExceptionSchema = v.any()

export type IdempotencyParameterMismatchExceptionSchema = v.InferOutput<
  typeof IdempotencyParameterMismatchExceptionSchema
>

export const ReferenceNameRequiredExceptionSchema = v.any()

export type ReferenceNameRequiredExceptionSchema = v.InferOutput<
  typeof ReferenceNameRequiredExceptionSchema
>

export const InvalidReferenceNameExceptionSchema = v.any()

export type InvalidReferenceNameExceptionSchema = v.InferOutput<
  typeof InvalidReferenceNameExceptionSchema
>

export const ReferenceDoesNotExistExceptionSchema = v.any()

export type ReferenceDoesNotExistExceptionSchema = v.InferOutput<
  typeof ReferenceDoesNotExistExceptionSchema
>

export const ReferenceTypeNotSupportedExceptionSchema = v.any()

export type ReferenceTypeNotSupportedExceptionSchema = v.InferOutput<
  typeof ReferenceTypeNotSupportedExceptionSchema
>

export const TitleRequiredExceptionSchema = v.any()

export type TitleRequiredExceptionSchema = v.InferOutput<typeof TitleRequiredExceptionSchema>

export const InvalidTitleExceptionSchema = v.any()

export type InvalidTitleExceptionSchema = v.InferOutput<typeof InvalidTitleExceptionSchema>

export const InvalidDescriptionExceptionSchema = v.any()

export type InvalidDescriptionExceptionSchema = v.InferOutput<
  typeof InvalidDescriptionExceptionSchema
>

export const TargetsRequiredExceptionSchema = v.any()

export type TargetsRequiredExceptionSchema = v.InferOutput<typeof TargetsRequiredExceptionSchema>

export const InvalidTargetsExceptionSchema = v.any()

export type InvalidTargetsExceptionSchema = v.InferOutput<typeof InvalidTargetsExceptionSchema>

export const TargetRequiredExceptionSchema = v.any()

export type TargetRequiredExceptionSchema = v.InferOutput<typeof TargetRequiredExceptionSchema>

export const InvalidTargetExceptionSchema = v.any()

export type InvalidTargetExceptionSchema = v.InferOutput<typeof InvalidTargetExceptionSchema>

export const MultipleRepositoriesInPullRequestExceptionSchema = v.any()

export type MultipleRepositoriesInPullRequestExceptionSchema = v.InferOutput<
  typeof MultipleRepositoriesInPullRequestExceptionSchema
>

export const MaximumOpenPullRequestsExceededExceptionSchema = v.any()

export type MaximumOpenPullRequestsExceededExceptionSchema = v.InferOutput<
  typeof MaximumOpenPullRequestsExceededExceptionSchema
>

export const SourceAndDestinationAreSameExceptionSchema = v.any()

export type SourceAndDestinationAreSameExceptionSchema = v.InferOutput<
  typeof SourceAndDestinationAreSameExceptionSchema
>

export const CreatePullRequestApprovalRuleOutputSchema = v.object({
  approvalRule: v.intersect([
    ApprovalRuleSchema,
    v.pipe(v.any(), v.description('Information about the created approval rule.')),
  ]),
})

export type CreatePullRequestApprovalRuleOutputSchema = v.InferOutput<
  typeof CreatePullRequestApprovalRuleOutputSchema
>

export const CreatePullRequestApprovalRuleInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request for which you want to create the approval rule.',
      ),
    ),
  ]),
  approvalRuleName: v.intersect([
    ApprovalRuleNameSchema,
    v.pipe(v.any(), v.description('The name for the approval rule.')),
  ]),
  approvalRuleContent: v.intersect([
    ApprovalRuleContentSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The content of the approval rule, including the number of approvals needed and the structure of an approval pool defined for approvals, if any. For more information about approval pools, see the AWS CodeCommit User Guide.</p> <note> <p>When you create the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following would be counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
      ),
    ),
  ]),
})

export type CreatePullRequestApprovalRuleInputSchema = v.InferOutput<
  typeof CreatePullRequestApprovalRuleInputSchema
>

export const ApprovalRuleNameRequiredExceptionSchema = v.any()

export type ApprovalRuleNameRequiredExceptionSchema = v.InferOutput<
  typeof ApprovalRuleNameRequiredExceptionSchema
>

export const InvalidApprovalRuleNameExceptionSchema = v.any()

export type InvalidApprovalRuleNameExceptionSchema = v.InferOutput<
  typeof InvalidApprovalRuleNameExceptionSchema
>

export const ApprovalRuleNameAlreadyExistsExceptionSchema = v.any()

export type ApprovalRuleNameAlreadyExistsExceptionSchema = v.InferOutput<
  typeof ApprovalRuleNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleContentRequiredExceptionSchema = v.any()

export type ApprovalRuleContentRequiredExceptionSchema = v.InferOutput<
  typeof ApprovalRuleContentRequiredExceptionSchema
>

export const InvalidApprovalRuleContentExceptionSchema = v.any()

export type InvalidApprovalRuleContentExceptionSchema = v.InferOutput<
  typeof InvalidApprovalRuleContentExceptionSchema
>

export const NumberOfRulesExceededExceptionSchema = v.any()

export type NumberOfRulesExceededExceptionSchema = v.InferOutput<
  typeof NumberOfRulesExceededExceptionSchema
>

export const PullRequestDoesNotExistExceptionSchema = v.any()

export type PullRequestDoesNotExistExceptionSchema = v.InferOutput<
  typeof PullRequestDoesNotExistExceptionSchema
>

export const InvalidPullRequestIdExceptionSchema = v.any()

export type InvalidPullRequestIdExceptionSchema = v.InferOutput<
  typeof InvalidPullRequestIdExceptionSchema
>

export const PullRequestIdRequiredExceptionSchema = v.any()

export type PullRequestIdRequiredExceptionSchema = v.InferOutput<
  typeof PullRequestIdRequiredExceptionSchema
>

export const PullRequestAlreadyClosedExceptionSchema = v.any()

export type PullRequestAlreadyClosedExceptionSchema = v.InferOutput<
  typeof PullRequestAlreadyClosedExceptionSchema
>

export const CreateRepositoryOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositoryMetadata: v.intersect([
        RepositoryMetadataSchema,
        v.pipe(v.any(), v.description('Information about the newly created repository.')),
      ]),
    }),
  ),
  v.description('Represents the output of a create repository operation.'),
)

export type CreateRepositoryOutputSchema = v.InferOutput<typeof CreateRepositoryOutputSchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagsMapSchema = v.record(v.string(), TagValueSchema)

export type TagsMapSchema = v.InferOutput<typeof TagsMapSchema>

export const CreateRepositoryInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the new repository to be created.</p> <note> <p>The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the <i>AWS CodeCommit User Guide</i>. The suffix .git is prohibited.</p> </note>',
        ),
      ),
    ]),
    repositoryDescription: v.optional(
      v.intersect([
        RepositoryDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A comment or description about the new repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
          ),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description('One or more tag key-value pairs to use when tagging this repository.'),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a create repository operation.'),
)

export type CreateRepositoryInputSchema = v.InferOutput<typeof CreateRepositoryInputSchema>

export const RepositoryNameExistsExceptionSchema = v.any()

export type RepositoryNameExistsExceptionSchema = v.InferOutput<
  typeof RepositoryNameExistsExceptionSchema
>

export const InvalidRepositoryDescriptionExceptionSchema = v.any()

export type InvalidRepositoryDescriptionExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryDescriptionExceptionSchema
>

export const RepositoryLimitExceededExceptionSchema = v.any()

export type RepositoryLimitExceededExceptionSchema = v.InferOutput<
  typeof RepositoryLimitExceededExceptionSchema
>

export const InvalidTagsMapExceptionSchema = v.any()

export type InvalidTagsMapExceptionSchema = v.InferOutput<typeof InvalidTagsMapExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsExceptionSchema = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const InvalidSystemTagUsageExceptionSchema = v.any()

export type InvalidSystemTagUsageExceptionSchema = v.InferOutput<
  typeof InvalidSystemTagUsageExceptionSchema
>

export const TagPolicyExceptionSchema = v.any()

export type TagPolicyExceptionSchema = v.InferOutput<typeof TagPolicyExceptionSchema>

export const CreateUnreferencedMergeCommitOutputSchema = v.partial(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The full commit ID of the commit that contains your merge results.'),
      ),
    ]),
    treeId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full SHA-1 pointer of the tree information for the commit that contains the merge results.',
        ),
      ),
    ]),
  }),
)

export type CreateUnreferencedMergeCommitOutputSchema = v.InferOutput<
  typeof CreateUnreferencedMergeCommitOutputSchema
>

export const ReplacementTypeEnumSchema = v.picklist([
  'KEEP_BASE',
  'KEEP_SOURCE',
  'KEEP_DESTINATION',
  'USE_NEW_CONTENT',
])

export type ReplacementTypeEnumSchema = v.InferOutput<typeof ReplacementTypeEnumSchema>

export const ReplaceContentEntrySchema = v.pipe(
  v.object({
    filePath: v.intersect([
      PathSchema,
      v.pipe(v.any(), v.description('The path of the conflicting file.')),
    ]),
    replacementType: v.intersect([
      ReplacementTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description('The replacement type to use when determining how to resolve the conflict.'),
      ),
    ]),
    content: v.optional(
      v.intersect([
        FileContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The base-64 encoded content to use when the replacement type is USE_NEW_CONTENT.',
          ),
        ),
      ]),
    ),
    fileMode: v.optional(
      v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(v.any(), v.description('The file mode to apply during conflict resoltion.')),
      ]),
    ),
  }),
  v.description(
    'Information about a replacement content entry in the conflict of a merge or pull request operation.',
  ),
)

export type ReplaceContentEntrySchema = v.InferOutput<typeof ReplaceContentEntrySchema>

export const ReplaceContentEntriesSchema = v.array(ReplaceContentEntrySchema)

export type ReplaceContentEntriesSchema = v.InferOutput<typeof ReplaceContentEntriesSchema>

export const ConflictResolutionSchema = v.pipe(
  v.partial(
    v.object({
      replaceContents: v.intersect([
        ReplaceContentEntriesSchema,
        v.pipe(
          v.any(),
          v.description('Files to have content replaced as part of the merge conflict resolution.'),
        ),
      ]),
      deleteFiles: v.intersect([
        DeleteFileEntriesSchema,
        v.pipe(
          v.any(),
          v.description('Files to be deleted as part of the merge conflict resolution.'),
        ),
      ]),
      setFileModes: v.intersect([
        SetFileModeEntriesSchema,
        v.pipe(
          v.any(),
          v.description('File modes that are set as part of the merge conflict resolution.'),
        ),
      ]),
    }),
  ),
  v.description(
    'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
  ),
)

export type ConflictResolutionSchema = v.InferOutput<typeof ConflictResolutionSchema>

export const CreateUnreferencedMergeCommitInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository where you want to create the unreferenced merge commit.',
      ),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  mergeOption: v.intersect([
    MergeOptionTypeEnumSchema,
    v.pipe(
      v.any(),
      v.description('The merge option or strategy you want to use to merge the code.'),
    ),
  ]),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  authorName: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the author who created the unreferenced commit. This information is used as both the author and committer for the commit.',
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description('The email address for the person who created the unreferenced commit.'),
      ),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The commit message for the unreferenced commit.')),
    ]),
  ),
  keepEmptyFolders: v.optional(
    v.intersect([
      KeepEmptyFoldersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
        ),
      ),
    ]),
  ),
  conflictResolution: v.optional(
    v.intersect([
      ConflictResolutionSchema,
      v.pipe(
        v.any(),
        v.description(
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
        ),
      ),
    ]),
  ),
})

export type CreateUnreferencedMergeCommitInputSchema = v.InferOutput<
  typeof CreateUnreferencedMergeCommitInputSchema
>

export const InvalidConflictResolutionExceptionSchema = v.any()

export type InvalidConflictResolutionExceptionSchema = v.InferOutput<
  typeof InvalidConflictResolutionExceptionSchema
>

export const ManualMergeRequiredExceptionSchema = v.any()

export type ManualMergeRequiredExceptionSchema = v.InferOutput<
  typeof ManualMergeRequiredExceptionSchema
>

export const MaximumConflictResolutionEntriesExceededExceptionSchema = v.any()

export type MaximumConflictResolutionEntriesExceededExceptionSchema = v.InferOutput<
  typeof MaximumConflictResolutionEntriesExceededExceptionSchema
>

export const MultipleConflictResolutionEntriesExceptionSchema = v.any()

export type MultipleConflictResolutionEntriesExceptionSchema = v.InferOutput<
  typeof MultipleConflictResolutionEntriesExceptionSchema
>

export const ReplacementTypeRequiredExceptionSchema = v.any()

export type ReplacementTypeRequiredExceptionSchema = v.InferOutput<
  typeof ReplacementTypeRequiredExceptionSchema
>

export const InvalidReplacementTypeExceptionSchema = v.any()

export type InvalidReplacementTypeExceptionSchema = v.InferOutput<
  typeof InvalidReplacementTypeExceptionSchema
>

export const ReplacementContentRequiredExceptionSchema = v.any()

export type ReplacementContentRequiredExceptionSchema = v.InferOutput<
  typeof ReplacementContentRequiredExceptionSchema
>

export const InvalidReplacementContentExceptionSchema = v.any()

export type InvalidReplacementContentExceptionSchema = v.InferOutput<
  typeof InvalidReplacementContentExceptionSchema
>

export const ConcurrentReferenceUpdateExceptionSchema = v.any()

export type ConcurrentReferenceUpdateExceptionSchema = v.InferOutput<
  typeof ConcurrentReferenceUpdateExceptionSchema
>

export const DeleteApprovalRuleTemplateOutputSchema = v.object({
  approvalRuleTemplateId: v.intersect([
    ApprovalRuleTemplateIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the deleted approval rule template. If the template has been previously deleted, the only response is a 200 OK.',
      ),
    ),
  ]),
})

export type DeleteApprovalRuleTemplateOutputSchema = v.InferOutput<
  typeof DeleteApprovalRuleTemplateOutputSchema
>

export const DeleteApprovalRuleTemplateInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(v.any(), v.description('The name of the approval rule template to delete.')),
  ]),
})

export type DeleteApprovalRuleTemplateInputSchema = v.InferOutput<
  typeof DeleteApprovalRuleTemplateInputSchema
>

export const ApprovalRuleTemplateInUseExceptionSchema = v.any()

export type ApprovalRuleTemplateInUseExceptionSchema = v.InferOutput<
  typeof ApprovalRuleTemplateInUseExceptionSchema
>

export const BranchInfoSchema = v.pipe(
  v.partial(
    v.object({
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The name of the branch.')),
      ]),
      commitId: v.intersect([
        CommitIdSchema,
        v.pipe(v.any(), v.description('The ID of the last commit made to the branch.')),
      ]),
    }),
  ),
  v.description('Returns information about a branch.'),
)

export type BranchInfoSchema = v.InferOutput<typeof BranchInfoSchema>

export const DeleteBranchOutputSchema = v.pipe(
  v.partial(
    v.object({
      deletedBranch: v.intersect([
        BranchInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the branch deleted by the operation, including the branch name and the commit ID that was the tip of the branch.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a delete branch operation.'),
)

export type DeleteBranchOutputSchema = v.InferOutput<typeof DeleteBranchOutputSchema>

export const DeleteBranchInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository that contains the branch to be deleted.'),
      ),
    ]),
    branchName: v.intersect([
      BranchNameSchema,
      v.pipe(v.any(), v.description('The name of the branch to delete.')),
    ]),
  }),
  v.description('Represents the input of a delete branch operation.'),
)

export type DeleteBranchInputSchema = v.InferOutput<typeof DeleteBranchInputSchema>

export const DefaultBranchCannotBeDeletedExceptionSchema = v.any()

export type DefaultBranchCannotBeDeletedExceptionSchema = v.InferOutput<
  typeof DefaultBranchCannotBeDeletedExceptionSchema
>

export const CommentIdSchema = v.string()

export type CommentIdSchema = v.InferOutput<typeof CommentIdSchema>

export const ContentSchema = v.string()

export type ContentSchema = v.InferOutput<typeof ContentSchema>

export const IsCommentDeletedSchema = v.boolean()

export type IsCommentDeletedSchema = v.InferOutput<typeof IsCommentDeletedSchema>

export const ReactionValueSchema = v.string()

export type ReactionValueSchema = v.InferOutput<typeof ReactionValueSchema>

export const CallerReactionsSchema = v.array(ReactionValueSchema)

export type CallerReactionsSchema = v.InferOutput<typeof CallerReactionsSchema>

export const CountSchema = v.pipe(v.number(), v.integer())

export type CountSchema = v.InferOutput<typeof CountSchema>

export const ReactionCountsMapSchema = v.record(v.string(), CountSchema)

export type ReactionCountsMapSchema = v.InferOutput<typeof ReactionCountsMapSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      commentId: v.intersect([
        CommentIdSchema,
        v.pipe(v.any(), v.description('The system-generated comment ID.')),
      ]),
      content: v.intersect([
        ContentSchema,
        v.pipe(v.any(), v.description('The content of the comment.')),
      ]),
      inReplyTo: v.intersect([
        CommentIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the comment for which this comment is a reply, if any.'),
        ),
      ]),
      creationDate: v.intersect([
        CreationDateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the comment was created, in timestamp format.'),
        ),
      ]),
      lastModifiedDate: v.intersect([
        LastModifiedDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the comment was most recently modified, in timestamp format.',
          ),
        ),
      ]),
      authorArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the person who posted the comment.'),
        ),
      ]),
      deleted: v.intersect([
        IsCommentDeletedSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating whether the comment has been deleted.'),
        ),
      ]),
      clientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          ),
        ),
      ]),
      callerReactions: v.intersect([
        CallerReactionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The emoji reactions to a comment, if any, submitted by the user whose credentials are associated with the call to the API.',
          ),
        ),
      ]),
      reactionCounts: v.intersect([
        ReactionCountsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string to integer map that represents the number of individual users who have responded to a comment with the specified reactions.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a specific comment.'),
)

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const DeleteCommentContentOutputSchema = v.partial(
  v.object({
    comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('Information about the comment you just deleted.')),
    ]),
  }),
)

export type DeleteCommentContentOutputSchema = v.InferOutput<
  typeof DeleteCommentContentOutputSchema
>

export const DeleteCommentContentInputSchema = v.object({
  commentId: v.intersect([
    CommentIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
      ),
    ),
  ]),
})

export type DeleteCommentContentInputSchema = v.InferOutput<typeof DeleteCommentContentInputSchema>

export const CommentDoesNotExistExceptionSchema = v.any()

export type CommentDoesNotExistExceptionSchema = v.InferOutput<
  typeof CommentDoesNotExistExceptionSchema
>

export const CommentIdRequiredExceptionSchema = v.any()

export type CommentIdRequiredExceptionSchema = v.InferOutput<
  typeof CommentIdRequiredExceptionSchema
>

export const InvalidCommentIdExceptionSchema = v.any()

export type InvalidCommentIdExceptionSchema = v.InferOutput<typeof InvalidCommentIdExceptionSchema>

export const CommentDeletedExceptionSchema = v.any()

export type CommentDeletedExceptionSchema = v.InferOutput<typeof CommentDeletedExceptionSchema>

export const DeleteFileOutputSchema = v.object({
  commitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The full commit ID of the commit that contains the change that deletes the file.',
      ),
    ),
  ]),
  blobId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description('The blob ID removed from the tree as part of deleting the file.'),
    ),
  ]),
  treeId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The full SHA-1 pointer of the tree information for the commit that contains the delete file change.',
      ),
    ),
  ]),
  filePath: v.intersect([
    PathSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fully qualified path to the file to be deleted, including the full name and extension of that file.',
      ),
    ),
  ]),
})

export type DeleteFileOutputSchema = v.InferOutput<typeof DeleteFileOutputSchema>

export const DeleteFileInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository that contains the file to delete.')),
  ]),
  branchName: v.intersect([
    BranchNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the branch where the commit that deletes the file is made.'),
    ),
  ]),
  filePath: v.intersect([
    PathSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fully qualified path to the file that to be deleted, including the full name and extension of that file. For example, /examples/file.md is a fully qualified path to a file named file.md in a folder named examples.',
      ),
    ),
  ]),
  parentCommitId: v.intersect([
    CommitIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the commit that is the tip of the branch where you want to create the commit that deletes the file. This must be the HEAD commit for the branch. The commit that deletes the file is created from this commit ID.',
      ),
    ),
  ]),
  keepEmptyFolders: v.optional(
    v.intersect([
      KeepEmptyFoldersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a file is the only object in the folder or directory, specifies whether to delete the folder or directory that contains the file. By default, empty folders are deleted. This includes empty folders that are part of the directory structure. For example, if the path to a file is dir1/dir2/dir3/dir4, and dir2 and dir3 are empty, deleting the last file in dir4 also deletes the empty folders dir4, dir3, and dir2.',
        ),
      ),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit message you want to include as part of deleting the file. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
        ),
      ),
    ]),
  ),
  name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of the author of the commit that deletes the file. If no name is specified, the user's ARN is used as the author name and committer name.",
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address for the commit that deletes the file. If no email address is specified, the email address is left blank.',
        ),
      ),
    ]),
  ),
})

export type DeleteFileInputSchema = v.InferOutput<typeof DeleteFileInputSchema>

export const DeletePullRequestApprovalRuleOutputSchema = v.object({
  approvalRuleId: v.intersect([
    ApprovalRuleIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The ID of the deleted approval rule. </p> <note> <p>If the approval rule was deleted in an earlier API call, the response is 200 OK without content.</p> </note>',
      ),
    ),
  ]),
})

export type DeletePullRequestApprovalRuleOutputSchema = v.InferOutput<
  typeof DeletePullRequestApprovalRuleOutputSchema
>

export const DeletePullRequestApprovalRuleInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request that contains the approval rule you want to delete.',
      ),
    ),
  ]),
  approvalRuleName: v.intersect([
    ApprovalRuleNameSchema,
    v.pipe(v.any(), v.description('The name of the approval rule you want to delete.')),
  ]),
})

export type DeletePullRequestApprovalRuleInputSchema = v.InferOutput<
  typeof DeletePullRequestApprovalRuleInputSchema
>

export const CannotDeleteApprovalRuleFromTemplateExceptionSchema = v.any()

export type CannotDeleteApprovalRuleFromTemplateExceptionSchema = v.InferOutput<
  typeof CannotDeleteApprovalRuleFromTemplateExceptionSchema
>

export const DeleteRepositoryOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositoryId: v.intersect([
        RepositoryIdSchema,
        v.pipe(v.any(), v.description('The ID of the repository that was deleted.')),
      ]),
    }),
  ),
  v.description('Represents the output of a delete repository operation.'),
)

export type DeleteRepositoryOutputSchema = v.InferOutput<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository to delete.')),
    ]),
  }),
  v.description('Represents the input of a delete repository operation.'),
)

export type DeleteRepositoryInputSchema = v.InferOutput<typeof DeleteRepositoryInputSchema>

export const DescribeMergeConflictsOutputSchema = v.object({
  conflictMetadata: v.intersect([
    ConflictMetadataSchema,
    v.pipe(v.any(), v.description('Contains metadata about the conflicts found in the merge.')),
  ]),
  mergeHunks: v.intersect([
    MergeHunksSchema,
    v.pipe(
      v.any(),
      v.description('A list of merge hunks of the differences between the files or lines.'),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  ),
  destinationCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  sourceCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  baseCommitId: v.optional(
    v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The commit ID of the merge base.')),
    ]),
  ),
})

export type DescribeMergeConflictsOutputSchema = v.InferOutput<
  typeof DescribeMergeConflictsOutputSchema
>

export const DescribeMergeConflictsInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository where you want to get information about a merge conflict.',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  mergeOption: v.intersect([
    MergeOptionTypeEnumSchema,
    v.pipe(
      v.any(),
      v.description('The merge option or strategy you want to use to merge the code.'),
    ),
  ]),
  maxMergeHunks: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of merge hunks to include in the output.')),
    ]),
  ),
  filePath: v.intersect([
    PathSchema,
    v.pipe(v.any(), v.description('The path of the target files used to describe the conflicts. ')),
  ]),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type DescribeMergeConflictsInputSchema = v.InferOutput<
  typeof DescribeMergeConflictsInputSchema
>

export const EventDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EventDateSchema = v.InferOutput<typeof EventDateSchema>

export const PullRequestEventTypeSchema = v.picklist([
  'PULL_REQUEST_CREATED',
  'PULL_REQUEST_STATUS_CHANGED',
  'PULL_REQUEST_SOURCE_REFERENCE_UPDATED',
  'PULL_REQUEST_MERGE_STATE_CHANGED',
  'PULL_REQUEST_APPROVAL_RULE_CREATED',
  'PULL_REQUEST_APPROVAL_RULE_UPDATED',
  'PULL_REQUEST_APPROVAL_RULE_DELETED',
  'PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN',
  'PULL_REQUEST_APPROVAL_STATE_CHANGED',
])

export type PullRequestEventTypeSchema = v.InferOutput<typeof PullRequestEventTypeSchema>

export const PullRequestCreatedEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository where the pull request was created.'),
        ),
      ]),
      sourceCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID on the source branch used when the pull request was created.',
          ),
        ),
      ]),
      destinationCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID of the tip of the branch specified as the destination branch when the pull request was created.',
          ),
        ),
      ]),
      mergeBase: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Metadata about the pull request that is used when comparing the pull request source with its destination.',
  ),
)

export type PullRequestCreatedEventMetadataSchema = v.InferOutput<
  typeof PullRequestCreatedEventMetadataSchema
>

export const PullRequestStatusChangedEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      pullRequestStatus: v.intersect([
        PullRequestStatusEnumSchema,
        v.pipe(v.any(), v.description('The changed status of the pull request.')),
      ]),
    }),
  ),
  v.description('Information about a change to the status of a pull request.'),
)

export type PullRequestStatusChangedEventMetadataSchema = v.InferOutput<
  typeof PullRequestStatusChangedEventMetadataSchema
>

export const PullRequestSourceReferenceUpdatedEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository where the pull request was updated.'),
        ),
      ]),
      beforeCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was updated.',
          ),
        ),
      ]),
      afterCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit in the source branch that was the tip of the branch at the time the pull request was updated.',
          ),
        ),
      ]),
      mergeBase: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an update to the source branch of a pull request.'),
)

export type PullRequestSourceReferenceUpdatedEventMetadataSchema = v.InferOutput<
  typeof PullRequestSourceReferenceUpdatedEventMetadataSchema
>

export const PullRequestMergedStateChangedEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository where the pull request was created.'),
        ),
      ]),
      destinationReference: v.intersect([
        ReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the branch that the pull request is merged into.'),
        ),
      ]),
      mergeMetadata: v.intersect([
        MergeMetadataSchema,
        v.pipe(v.any(), v.description('Information about the merge state change event.')),
      ]),
    }),
  ),
  v.description(
    'Returns information about the change in the merge state for a pull request event. ',
  ),
)

export type PullRequestMergedStateChangedEventMetadataSchema = v.InferOutput<
  typeof PullRequestMergedStateChangedEventMetadataSchema
>

export const ApprovalRuleEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      approvalRuleName: v.intersect([
        ApprovalRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the approval rule.')),
      ]),
      approvalRuleId: v.intersect([
        ApprovalRuleIdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the approval rule.')),
      ]),
      approvalRuleContent: v.intersect([
        ApprovalRuleContentSchema,
        v.pipe(v.any(), v.description('The content of the approval rule.')),
      ]),
    }),
  ),
  v.description('Returns information about an event for an approval rule.'),
)

export type ApprovalRuleEventMetadataSchema = v.InferOutput<typeof ApprovalRuleEventMetadataSchema>

export const ApprovalStateSchema = v.picklist(['APPROVE', 'REVOKE'])

export type ApprovalStateSchema = v.InferOutput<typeof ApprovalStateSchema>

export const ApprovalStateChangedEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description('The revision ID of the pull request when the approval state changed.'),
        ),
      ]),
      approvalStatus: v.intersect([
        ApprovalStateSchema,
        v.pipe(v.any(), v.description('The approval status for the pull request.')),
      ]),
    }),
  ),
  v.description('Returns information about a change in the approval state for a pull request.'),
)

export type ApprovalStateChangedEventMetadataSchema = v.InferOutput<
  typeof ApprovalStateChangedEventMetadataSchema
>

export const OverrideStatusSchema = v.picklist(['OVERRIDE', 'REVOKE'])

export type OverrideStatusSchema = v.InferOutput<typeof OverrideStatusSchema>

export const ApprovalRuleOverriddenEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description('The revision ID of the pull request when the override event occurred.'),
        ),
      ]),
      overrideStatus: v.intersect([
        OverrideStatusSchema,
        v.pipe(v.any(), v.description('The status of the override event.')),
      ]),
    }),
  ),
  v.description(
    'Returns information about an override event for approval rules for a pull request.',
  ),
)

export type ApprovalRuleOverriddenEventMetadataSchema = v.InferOutput<
  typeof ApprovalRuleOverriddenEventMetadataSchema
>

export const PullRequestEventSchema = v.pipe(
  v.partial(
    v.object({
      pullRequestId: v.intersect([
        PullRequestIdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
      ]),
      eventDate: v.intersect([
        EventDateSchema,
        v.pipe(
          v.any(),
          v.description('The day and time of the pull request event, in timestamp format.'),
        ),
      ]),
      pullRequestEventType: v.intersect([
        PullRequestEventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the pull request event (for example, a status change event (PULL_REQUEST_STATUS_CHANGED) or update event (PULL_REQUEST_SOURCE_REFERENCE_UPDATED)).',
          ),
        ),
      ]),
      actorArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
          ),
        ),
      ]),
      pullRequestCreatedEventMetadata: v.intersect([
        PullRequestCreatedEventMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the source and destination branches for the pull request.',
          ),
        ),
      ]),
      pullRequestStatusChangedEventMetadata: v.intersect([
        PullRequestStatusChangedEventMetadataSchema,
        v.pipe(
          v.any(),
          v.description('Information about the change in status for the pull request event.'),
        ),
      ]),
      pullRequestSourceReferenceUpdatedEventMetadata: v.intersect([
        PullRequestSourceReferenceUpdatedEventMetadataSchema,
        v.pipe(
          v.any(),
          v.description('Information about the updated source branch for the pull request event. '),
        ),
      ]),
      pullRequestMergedStateChangedEventMetadata: v.intersect([
        PullRequestMergedStateChangedEventMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the change in mergability state for the pull request event.',
          ),
        ),
      ]),
      approvalRuleEventMetadata: v.intersect([
        ApprovalRuleEventMetadataSchema,
        v.pipe(v.any(), v.description('Information about a pull request event.')),
      ]),
      approvalStateChangedEventMetadata: v.intersect([
        ApprovalStateChangedEventMetadataSchema,
        v.pipe(
          v.any(),
          v.description('Information about an approval state change for a pull request.'),
        ),
      ]),
      approvalRuleOverriddenEventMetadata: v.intersect([
        ApprovalRuleOverriddenEventMetadataSchema,
        v.pipe(
          v.any(),
          v.description('Information about an approval rule override event for a pull request.'),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a pull request event.'),
)

export type PullRequestEventSchema = v.InferOutput<typeof PullRequestEventSchema>

export const PullRequestEventListSchema = v.array(PullRequestEventSchema)

export type PullRequestEventListSchema = v.InferOutput<typeof PullRequestEventListSchema>

export const DescribePullRequestEventsOutputSchema = v.object({
  pullRequestEvents: v.intersect([
    PullRequestEventListSchema,
    v.pipe(v.any(), v.description('Information about the pull request events.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type DescribePullRequestEventsOutputSchema = v.InferOutput<
  typeof DescribePullRequestEventsOutputSchema
>

export const DescribePullRequestEventsInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  pullRequestEventType: v.optional(
    v.intersect([
      PullRequestEventTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The pull request event type about which you want to return information.',
        ),
      ),
    ]),
  ),
  actorArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 events, which is also the maximum number of events that can be returned in a result.',
        ),
      ),
    ]),
  ),
})

export type DescribePullRequestEventsInputSchema = v.InferOutput<
  typeof DescribePullRequestEventsInputSchema
>

export const InvalidPullRequestEventTypeExceptionSchema = v.any()

export type InvalidPullRequestEventTypeExceptionSchema = v.InferOutput<
  typeof InvalidPullRequestEventTypeExceptionSchema
>

export const InvalidActorArnExceptionSchema = v.any()

export type InvalidActorArnExceptionSchema = v.InferOutput<typeof InvalidActorArnExceptionSchema>

export const ActorDoesNotExistExceptionSchema = v.any()

export type ActorDoesNotExistExceptionSchema = v.InferOutput<
  typeof ActorDoesNotExistExceptionSchema
>

export const InvalidMaxResultsExceptionSchema = v.any()

export type InvalidMaxResultsExceptionSchema = v.InferOutput<
  typeof InvalidMaxResultsExceptionSchema
>

export const DisassociateApprovalRuleTemplateFromRepositoryInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the approval rule template to disassociate from a specified repository.',
      ),
    ),
  ]),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository you want to disassociate from the template.'),
    ),
  ]),
})

export type DisassociateApprovalRuleTemplateFromRepositoryInputSchema = v.InferOutput<
  typeof DisassociateApprovalRuleTemplateFromRepositoryInputSchema
>

export const ApprovedSchema = v.boolean()

export type ApprovedSchema = v.InferOutput<typeof ApprovedSchema>

export const OverriddenSchema = v.boolean()

export type OverriddenSchema = v.InferOutput<typeof OverriddenSchema>

export const ApprovalRulesSatisfiedListSchema = v.array(ApprovalRuleNameSchema)

export type ApprovalRulesSatisfiedListSchema = v.InferOutput<
  typeof ApprovalRulesSatisfiedListSchema
>

export const ApprovalRulesNotSatisfiedListSchema = v.array(ApprovalRuleNameSchema)

export type ApprovalRulesNotSatisfiedListSchema = v.InferOutput<
  typeof ApprovalRulesNotSatisfiedListSchema
>

export const EvaluationSchema = v.pipe(
  v.partial(
    v.object({
      approved: v.intersect([
        ApprovedSchema,
        v.pipe(v.any(), v.description('Whether the state of the pull request is approved.')),
      ]),
      overridden: v.intersect([
        OverriddenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the approval rule requirements for the pull request have been overridden and no longer need to be met.',
          ),
        ),
      ]),
      approvalRulesSatisfied: v.intersect([
        ApprovalRulesSatisfiedListSchema,
        v.pipe(
          v.any(),
          v.description('The names of the approval rules that have had their conditions met.'),
        ),
      ]),
      approvalRulesNotSatisfied: v.intersect([
        ApprovalRulesNotSatisfiedListSchema,
        v.pipe(
          v.any(),
          v.description('The names of the approval rules that have not had their conditions met.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns information about the approval rules applied to a pull request and whether conditions have been met.',
  ),
)

export type EvaluationSchema = v.InferOutput<typeof EvaluationSchema>

export const EvaluatePullRequestApprovalRulesOutputSchema = v.object({
  evaluation: v.intersect([
    EvaluationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The result of the evaluation, including the names of the rules whose conditions have been met (if any), the names of the rules whose conditions have not been met (if any), whether the pull request is in the approved state, and whether the pull request approval rule has been set aside by an override. ',
      ),
    ),
  ]),
})

export type EvaluatePullRequestApprovalRulesOutputSchema = v.InferOutput<
  typeof EvaluatePullRequestApprovalRulesOutputSchema
>

export const EvaluatePullRequestApprovalRulesInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description('The system-generated ID of the pull request you want to evaluate.'),
    ),
  ]),
  revisionId: v.intersect([
    RevisionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID for the pull request revision. To retrieve the most recent revision ID for a pull request, use <a>GetPullRequest</a>.',
      ),
    ),
  ]),
})

export type EvaluatePullRequestApprovalRulesInputSchema = v.InferOutput<
  typeof EvaluatePullRequestApprovalRulesInputSchema
>

export const InvalidRevisionIdExceptionSchema = v.any()

export type InvalidRevisionIdExceptionSchema = v.InferOutput<
  typeof InvalidRevisionIdExceptionSchema
>

export const RevisionIdRequiredExceptionSchema = v.any()

export type RevisionIdRequiredExceptionSchema = v.InferOutput<
  typeof RevisionIdRequiredExceptionSchema
>

export const RevisionNotCurrentExceptionSchema = v.any()

export type RevisionNotCurrentExceptionSchema = v.InferOutput<
  typeof RevisionNotCurrentExceptionSchema
>

export const GetApprovalRuleTemplateOutputSchema = v.object({
  approvalRuleTemplate: v.intersect([
    ApprovalRuleTemplateSchema,
    v.pipe(v.any(), v.description('The content and structure of the approval rule template.')),
  ]),
})

export type GetApprovalRuleTemplateOutputSchema = v.InferOutput<
  typeof GetApprovalRuleTemplateOutputSchema
>

export const GetApprovalRuleTemplateInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the approval rule template for which you want to get information.',
      ),
    ),
  ]),
})

export type GetApprovalRuleTemplateInputSchema = v.InferOutput<
  typeof GetApprovalRuleTemplateInputSchema
>

export const BlobSchema = v.string()

export type BlobSchema = v.InferOutput<typeof BlobSchema>

export const GetBlobOutputSchema = v.pipe(
  v.object({
    content: v.intersect([
      BlobSchema,
      v.pipe(v.any(), v.description('The content of the blob, usually a file.')),
    ]),
  }),
  v.description('Represents the output of a get blob operation.'),
)

export type GetBlobOutputSchema = v.InferOutput<typeof GetBlobOutputSchema>

export const GetBlobInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository that contains the blob.')),
    ]),
    blobId: v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The ID of the blob, which is its SHA-1 pointer.')),
    ]),
  }),
  v.description('Represents the input of a get blob operation.'),
)

export type GetBlobInputSchema = v.InferOutput<typeof GetBlobInputSchema>

export const BlobIdRequiredExceptionSchema = v.any()

export type BlobIdRequiredExceptionSchema = v.InferOutput<typeof BlobIdRequiredExceptionSchema>

export const InvalidBlobIdExceptionSchema = v.any()

export type InvalidBlobIdExceptionSchema = v.InferOutput<typeof InvalidBlobIdExceptionSchema>

export const BlobIdDoesNotExistExceptionSchema = v.any()

export type BlobIdDoesNotExistExceptionSchema = v.InferOutput<
  typeof BlobIdDoesNotExistExceptionSchema
>

export const FileTooLargeExceptionSchema = v.any()

export type FileTooLargeExceptionSchema = v.InferOutput<typeof FileTooLargeExceptionSchema>

export const GetBranchOutputSchema = v.pipe(
  v.partial(
    v.object({
      branch: v.intersect([
        BranchInfoSchema,
        v.pipe(v.any(), v.description('The name of the branch.')),
      ]),
    }),
  ),
  v.description('Represents the output of a get branch operation.'),
)

export type GetBranchOutputSchema = v.InferOutput<typeof GetBranchOutputSchema>

export const GetBranchInputSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository that contains the branch for which you want to retrieve information.',
          ),
        ),
      ]),
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the branch for which you want to retrieve information.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the input of a get branch operation.'),
)

export type GetBranchInputSchema = v.InferOutput<typeof GetBranchInputSchema>

export const GetCommentOutputSchema = v.partial(
  v.object({
    comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('The contents of the comment.')),
    ]),
  }),
)

export type GetCommentOutputSchema = v.InferOutput<typeof GetCommentOutputSchema>

export const GetCommentInputSchema = v.object({
  commentId: v.intersect([
    CommentIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
      ),
    ),
  ]),
})

export type GetCommentInputSchema = v.InferOutput<typeof GetCommentInputSchema>

export const ReactionEmojiSchema = v.string()

export type ReactionEmojiSchema = v.InferOutput<typeof ReactionEmojiSchema>

export const ReactionShortCodeSchema = v.string()

export type ReactionShortCodeSchema = v.InferOutput<typeof ReactionShortCodeSchema>

export const ReactionUnicodeSchema = v.string()

export type ReactionUnicodeSchema = v.InferOutput<typeof ReactionUnicodeSchema>

export const ReactionValueFormatsSchema = v.pipe(
  v.partial(
    v.object({
      emoji: v.intersect([
        ReactionEmojiSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Emoji Version 1.0 graphic of the reaction. These graphics are interpreted slightly differently on different operating systems.',
          ),
        ),
      ]),
      shortCode: v.intersect([
        ReactionShortCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The emoji short code for the reaction. Short codes are interpreted slightly differently on different operating systems. ',
          ),
        ),
      ]),
      unicode: v.intersect([
        ReactionUnicodeSchema,
        v.pipe(v.any(), v.description('The Unicode codepoint for the reaction.')),
      ]),
    }),
  ),
  v.description(
    'Information about the values for reactions to a comment. AWS CodeCommit supports a limited set of reactions.',
  ),
)

export type ReactionValueFormatsSchema = v.InferOutput<typeof ReactionValueFormatsSchema>

export const ReactionUsersListSchema = v.array(ArnSchema)

export type ReactionUsersListSchema = v.InferOutput<typeof ReactionUsersListSchema>

export const ReactionForCommentSchema = v.pipe(
  v.partial(
    v.object({
      reaction: v.intersect([
        ReactionValueFormatsSchema,
        v.pipe(v.any(), v.description('The reaction for a specified comment.')),
      ]),
      reactionUsers: v.intersect([
        ReactionUsersListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of users who have provided reactions to the comment.',
          ),
        ),
      ]),
      reactionsFromDeletedUsersCount: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description(
            'A numerical count of users who reacted with the specified emoji whose identities have been subsequently deleted from IAM. While these IAM users or roles no longer exist, the reactions might still appear in total reaction counts.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the reaction values provided by users on a comment.'),
)

export type ReactionForCommentSchema = v.InferOutput<typeof ReactionForCommentSchema>

export const ReactionsForCommentListSchema = v.array(ReactionForCommentSchema)

export type ReactionsForCommentListSchema = v.InferOutput<typeof ReactionsForCommentListSchema>

export const GetCommentReactionsOutputSchema = v.object({
  reactionsForComment: v.intersect([
    ReactionsForCommentListSchema,
    v.pipe(v.any(), v.description('An array of reactions to the specified comment.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type GetCommentReactionsOutputSchema = v.InferOutput<typeof GetCommentReactionsOutputSchema>

export const GetCommentReactionsInputSchema = v.object({
  commentId: v.intersect([
    CommentIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the comment for which you want to get reactions information.'),
    ),
  ]),
  reactionUserArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results. ',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results. The default is the same as the allowed maximum, 1,000.',
        ),
      ),
    ]),
  ),
})

export type GetCommentReactionsInputSchema = v.InferOutput<typeof GetCommentReactionsInputSchema>

export const InvalidReactionUserArnExceptionSchema = v.any()

export type InvalidReactionUserArnExceptionSchema = v.InferOutput<
  typeof InvalidReactionUserArnExceptionSchema
>

export const PositionSchema = v.pipe(v.number(), v.integer())

export type PositionSchema = v.InferOutput<typeof PositionSchema>

export const RelativeFileVersionEnumSchema = v.picklist(['BEFORE', 'AFTER'])

export type RelativeFileVersionEnumSchema = v.InferOutput<typeof RelativeFileVersionEnumSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      filePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the file being compared, including its extension and subdirectory, if any.',
          ),
        ),
      ]),
      filePosition: v.intersect([
        PositionSchema,
        v.pipe(
          v.any(),
          v.description('The position of a change in a compared file, in line number format.'),
        ),
      ]),
      relativeFileVersion: v.intersect([
        RelativeFileVersionEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'In a comparison of commits or a pull request, whether the change is in the before or after of that comparison.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Returns information about the location of a change or comment in the comparison between two commits or a pull request.',
  ),
)

export type LocationSchema = v.InferOutput<typeof LocationSchema>

export const CommentsSchema = v.array(CommentSchema)

export type CommentsSchema = v.InferOutput<typeof CommentsSchema>

export const CommentsForComparedCommitSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository that contains the compared commits.'),
        ),
      ]),
      beforeCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit used to establish the before of the comparison.',
          ),
        ),
      ]),
      afterCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit used to establish the after of the comparison.',
          ),
        ),
      ]),
      beforeBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full blob ID of the commit used to establish the before of the comparison.',
          ),
        ),
      ]),
      afterBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full blob ID of the commit used to establish the after of the comparison.',
          ),
        ),
      ]),
      location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Location information about the comment on the comparison, including the file name, line number, and whether the version of the file where the comment was made is BEFORE or AFTER.',
          ),
        ),
      ]),
      comments: v.intersect([
        CommentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of comment objects. Each comment object contains information about a comment on the comparison between commits.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about comments on the comparison between two commits.'),
)

export type CommentsForComparedCommitSchema = v.InferOutput<typeof CommentsForComparedCommitSchema>

export const CommentsForComparedCommitDataSchema = v.array(CommentsForComparedCommitSchema)

export type CommentsForComparedCommitDataSchema = v.InferOutput<
  typeof CommentsForComparedCommitDataSchema
>

export const GetCommentsForComparedCommitOutputSchema = v.partial(
  v.object({
    commentsForComparedCommitData: v.intersect([
      CommentsForComparedCommitDataSchema,
      v.pipe(v.any(), v.description('A list of comment objects on the compared commit.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  }),
)

export type GetCommentsForComparedCommitOutputSchema = v.InferOutput<
  typeof GetCommentsForComparedCommitOutputSchema
>

export const GetCommentsForComparedCommitInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository where you want to compare commits.')),
  ]),
  beforeCommitId: v.optional(
    v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'To establish the directionality of the comparison, the full commit ID of the before commit.',
        ),
      ),
    ]),
  ),
  afterCommitId: v.intersect([
    CommitIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'To establish the directionality of the comparison, the full commit ID of the after commit.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that when provided in a request, returns the next batch of the results. ',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments, but you can configure up to 500.',
        ),
      ),
    ]),
  ),
})

export type GetCommentsForComparedCommitInputSchema = v.InferOutput<
  typeof GetCommentsForComparedCommitInputSchema
>

export const CommentsForPullRequestSchema = v.pipe(
  v.partial(
    v.object({
      pullRequestId: v.intersect([
        PullRequestIdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
      ]),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository that contains the pull request.'),
        ),
      ]),
      beforeCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit that was the tip of the destination branch when the pull request was created. This commit is superceded by the after commit in the source branch when and if you merge the source branch into the destination branch.',
          ),
        ),
      ]),
      afterCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit that was the tip of the source branch at the time the comment was made. ',
          ),
        ),
      ]),
      beforeBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full blob ID of the file on which you want to comment on the destination commit.',
          ),
        ),
      ]),
      afterBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full blob ID of the file on which you want to comment on the source commit.',
          ),
        ),
      ]),
      location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Location information about the comment on the pull request, including the file name, line number, and whether the version of the file where the comment was made is BEFORE (destination branch) or AFTER (source branch).',
          ),
        ),
      ]),
      comments: v.intersect([
        CommentsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of comment objects. Each comment object contains information about a comment on the pull request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about comments on a pull request.'),
)

export type CommentsForPullRequestSchema = v.InferOutput<typeof CommentsForPullRequestSchema>

export const CommentsForPullRequestDataSchema = v.array(CommentsForPullRequestSchema)

export type CommentsForPullRequestDataSchema = v.InferOutput<
  typeof CommentsForPullRequestDataSchema
>

export const GetCommentsForPullRequestOutputSchema = v.partial(
  v.object({
    commentsForPullRequestData: v.intersect([
      CommentsForPullRequestDataSchema,
      v.pipe(v.any(), v.description('An array of comment objects on the pull request.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  }),
)

export type GetCommentsForPullRequestOutputSchema = v.InferOutput<
  typeof GetCommentsForPullRequestOutputSchema
>

export const GetCommentsForPullRequestInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  repositoryName: v.optional(
    v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository that contains the pull request.')),
    ]),
  ),
  beforeCommitId: v.optional(
    v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
        ),
      ),
    ]),
  ),
  afterCommitId: v.optional(
    v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments. You can return up to 500 comments with a single request.',
        ),
      ),
    ]),
  ),
})

export type GetCommentsForPullRequestInputSchema = v.InferOutput<
  typeof GetCommentsForPullRequestInputSchema
>

export const RepositoryNotAssociatedWithPullRequestExceptionSchema = v.any()

export type RepositoryNotAssociatedWithPullRequestExceptionSchema = v.InferOutput<
  typeof RepositoryNotAssociatedWithPullRequestExceptionSchema
>

export const GetCommitOutputSchema = v.pipe(
  v.object({
    commit: v.intersect([
      CommitSchema,
      v.pipe(
        v.any(),
        v.description(
          'A commit data type object that contains information about the specified commit.',
        ),
      ),
    ]),
  }),
  v.description('Represents the output of a get commit operation.'),
)

export type GetCommitOutputSchema = v.InferOutput<typeof GetCommitOutputSchema>

export const GetCommitInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository to which the commit was made.')),
    ]),
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The commit ID. Commit IDs are the full SHA ID of the commit.'),
      ),
    ]),
  }),
  v.description('Represents the input of a get commit operation.'),
)

export type GetCommitInputSchema = v.InferOutput<typeof GetCommitInputSchema>

export const CommitIdDoesNotExistExceptionSchema = v.any()

export type CommitIdDoesNotExistExceptionSchema = v.InferOutput<
  typeof CommitIdDoesNotExistExceptionSchema
>

export const ModeSchema = v.string()

export type ModeSchema = v.InferOutput<typeof ModeSchema>

export const BlobMetadataSchema = v.pipe(
  v.partial(
    v.object({
      blobId: v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The full ID of the blob.')),
      ]),
      path: v.intersect([
        PathSchema,
        v.pipe(v.any(), v.description('The path to the blob and associated file name, if any.')),
      ]),
      mode: v.intersect([
        ModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The file mode permissions of the blob. File mode permission codes include:</p> <ul> <li> <p> <code>100644</code> indicates read/write</p> </li> <li> <p> <code>100755</code> indicates read/write/execute</p> </li> <li> <p> <code>160000</code> indicates a submodule</p> </li> <li> <p> <code>120000</code> indicates a symlink</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a specific Git blob object.'),
)

export type BlobMetadataSchema = v.InferOutput<typeof BlobMetadataSchema>

export const DifferenceSchema = v.pipe(
  v.partial(
    v.object({
      beforeBlob: v.intersect([
        BlobMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about a <code>beforeBlob</code> data type object, including the ID, the file mode permission code, and the path.',
          ),
        ),
      ]),
      afterBlob: v.intersect([
        BlobMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about an <code>afterBlob</code> data type object, including the ID, the file mode permission code, and the path.',
          ),
        ),
      ]),
      changeType: v.intersect([
        ChangeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the change type of the difference is an addition (A), deletion (D), or modification (M).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a set of differences for a commit specifier.'),
)

export type DifferenceSchema = v.InferOutput<typeof DifferenceSchema>

export const DifferenceListSchema = v.array(DifferenceSchema)

export type DifferenceListSchema = v.InferOutput<typeof DifferenceListSchema>

export const GetDifferencesOutputSchema = v.partial(
  v.object({
    differences: v.intersect([
      DifferenceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A data type object that contains information about the differences, including whether the difference is added, modified, or deleted (A, D, M).',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  }),
)

export type GetDifferencesOutputSchema = v.InferOutput<typeof GetDifferencesOutputSchema>

export const LimitSchema = v.pipe(v.number(), v.integer())

export type LimitSchema = v.InferOutput<typeof LimitSchema>

export const GetDifferencesInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository where you want to get differences.')),
  ]),
  beforeCommitSpecifier: v.optional(
    v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
        ),
      ),
    ]),
  ),
  afterCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
      ),
    ),
  ]),
  beforePath: v.optional(
    v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
        ),
      ),
    ]),
  ),
  afterPath: v.optional(
    v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      LimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type GetDifferencesInputSchema = v.InferOutput<typeof GetDifferencesInputSchema>

export const PathDoesNotExistExceptionSchema = v.any()

export type PathDoesNotExistExceptionSchema = v.InferOutput<typeof PathDoesNotExistExceptionSchema>

export const ObjectSizeSchema = v.pipe(v.number(), v.integer())

export type ObjectSizeSchema = v.InferOutput<typeof ObjectSizeSchema>

export const GetFileOutputSchema = v.object({
  commitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The full commit ID of the commit that contains the content returned by GetFile.',
      ),
    ),
  ]),
  blobId: v.intersect([
    ObjectIdSchema,
    v.pipe(v.any(), v.description('The blob ID of the object that represents the file content.')),
  ]),
  filePath: v.intersect([
    PathSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fully qualified path to the specified file. Returns the name and extension of the file.',
      ),
    ),
  ]),
  fileMode: v.intersect([
    FileModeTypeEnumSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The extrapolated file mode permissions of the blob. Valid values include strings such as EXECUTABLE and not numeric values.</p> <note> <p>The file mode permissions returned by this API are not the standard file mode permission values, such as 100644, but rather extrapolated values. See the supported return values.</p> </note>',
      ),
    ),
  ]),
  fileSize: v.intersect([
    ObjectSizeSchema,
    v.pipe(v.any(), v.description('The size of the contents of the file, in bytes.')),
  ]),
  fileContent: v.intersect([
    FileContentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The base-64 encoded binary data object that represents the content of the file.',
      ),
    ),
  ]),
})

export type GetFileOutputSchema = v.InferOutput<typeof GetFileOutputSchema>

export const GetFileInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository that contains the file.')),
  ]),
  commitSpecifier: v.optional(
    v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully quaified reference that identifies the commit that contains the file. For example, you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/master. If none is provided, the head commit is used.',
        ),
      ),
    ]),
  ),
  filePath: v.intersect([
    PathSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fully qualified path to the file, including the full name and extension of the file. For example, /examples/file.md is the fully qualified path to a file named file.md in a folder named examples.',
      ),
    ),
  ]),
})

export type GetFileInputSchema = v.InferOutput<typeof GetFileInputSchema>

export const FolderSchema = v.pipe(
  v.partial(
    v.object({
      treeId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
          ),
        ),
      ]),
      absolutePath: v.intersect([
        PathSchema,
        v.pipe(v.any(), v.description('The fully qualified path of the folder in the repository.')),
      ]),
      relativePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path of the specified folder from the folder where the query originated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a folder in a repository.'),
)

export type FolderSchema = v.InferOutput<typeof FolderSchema>

export const FolderListSchema = v.array(FolderSchema)

export type FolderListSchema = v.InferOutput<typeof FolderListSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      blobId: v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The blob ID that contains the file information.')),
      ]),
      absolutePath: v.intersect([
        PathSchema,
        v.pipe(v.any(), v.description('The fully qualified path to the file in the repository.')),
      ]),
      relativePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path of the file from the folder where the query originated.',
          ),
        ),
      ]),
      fileMode: v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a file in a repository.'),
)

export type FileSchema = v.InferOutput<typeof FileSchema>

export const FileListSchema = v.array(FileSchema)

export type FileListSchema = v.InferOutput<typeof FileListSchema>

export const SymbolicLinkSchema = v.pipe(
  v.partial(
    v.object({
      blobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The blob ID that contains the information about the symbolic link.'),
        ),
      ]),
      absolutePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description('The fully qualified path to the folder that contains the symbolic link.'),
        ),
      ]),
      relativePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path of the symbolic link from the folder where the query originated.',
          ),
        ),
      ]),
      fileMode: v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file mode permissions of the blob that cotains information about the symbolic link.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a symbolic link in a repository folder.'),
)

export type SymbolicLinkSchema = v.InferOutput<typeof SymbolicLinkSchema>

export const SymbolicLinkListSchema = v.array(SymbolicLinkSchema)

export type SymbolicLinkListSchema = v.InferOutput<typeof SymbolicLinkListSchema>

export const SubModuleSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The commit ID that contains the reference to the submodule.'),
        ),
      ]),
      absolutePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified path to the folder that contains the reference to the submodule.',
          ),
        ),
      ]),
      relativePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path of the submodule from the folder where the query originated.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a submodule reference in a repository folder.'),
)

export type SubModuleSchema = v.InferOutput<typeof SubModuleSchema>

export const SubModuleListSchema = v.array(SubModuleSchema)

export type SubModuleListSchema = v.InferOutput<typeof SubModuleListSchema>

export const GetFolderOutputSchema = v.object({
  commitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The full commit ID used as a reference for the returned version of the folder content.',
      ),
    ),
  ]),
  folderPath: v.intersect([
    PathSchema,
    v.pipe(
      v.any(),
      v.description('The fully qualified path of the folder whose contents are returned.'),
    ),
  ]),
  treeId: v.optional(
    v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
        ),
      ),
    ]),
  ),
  subFolders: v.optional(
    v.intersect([
      FolderListSchema,
      v.pipe(
        v.any(),
        v.description('The list of folders that exist under the specified folder, if any.'),
      ),
    ]),
  ),
  files: v.optional(
    v.intersect([
      FileListSchema,
      v.pipe(v.any(), v.description('The list of files in the specified folder, if any.')),
    ]),
  ),
  symbolicLinks: v.optional(
    v.intersect([
      SymbolicLinkListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of symbolic links to other files and folders in the specified folder, if any.',
        ),
      ),
    ]),
  ),
  subModules: v.optional(
    v.intersect([
      SubModuleListSchema,
      v.pipe(v.any(), v.description('The list of submodules in the specified folder, if any.')),
    ]),
  ),
})

export type GetFolderOutputSchema = v.InferOutput<typeof GetFolderOutputSchema>

export const GetFolderInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(v.any(), v.description('The name of the repository.')),
  ]),
  commitSpecifier: v.optional(
    v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "A fully qualified reference used to identify a commit that contains the version of the folder's content to return. A fully qualified reference can be a commit ID, branch name, tag, or reference such as HEAD. If no specifier is provided, the folder content is returned as it exists in the HEAD commit.",
        ),
      ),
    ]),
  ),
  folderPath: v.intersect([
    PathSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fully qualified path to the folder whose contents are returned, including the folder name. For example, /examples is a fully-qualified path to a folder named examples that was created off of the root directory (/) of a repository. ',
      ),
    ),
  ]),
})

export type GetFolderInputSchema = v.InferOutput<typeof GetFolderInputSchema>

export const FolderDoesNotExistExceptionSchema = v.any()

export type FolderDoesNotExistExceptionSchema = v.InferOutput<
  typeof FolderDoesNotExistExceptionSchema
>

export const GetMergeCommitOutputSchema = v.partial(
  v.object({
    sourceCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the source commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    destinationCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    baseCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The commit ID of the merge base.')),
    ]),
    mergedCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID for the merge commit created when the source branch was merged into the destination branch. If the fast-forward merge strategy was used, there is no merge commit.',
        ),
      ),
    ]),
  }),
)

export type GetMergeCommitOutputSchema = v.InferOutput<typeof GetMergeCommitOutputSchema>

export const GetMergeCommitInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository that contains the merge commit about which you want to get information.',
      ),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
})

export type GetMergeCommitInputSchema = v.InferOutput<typeof GetMergeCommitInputSchema>

export const IsMergeableSchema = v.boolean()

export type IsMergeableSchema = v.InferOutput<typeof IsMergeableSchema>

export const ConflictMetadataListSchema = v.array(ConflictMetadataSchema)

export type ConflictMetadataListSchema = v.InferOutput<typeof ConflictMetadataListSchema>

export const GetMergeConflictsOutputSchema = v.object({
  mergeable: v.intersect([
    IsMergeableSchema,
    v.pipe(
      v.any(),
      v.description(
        'A Boolean value that indicates whether the code is mergeable by the specified merge option.',
      ),
    ),
  ]),
  destinationCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  sourceCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  baseCommitId: v.optional(
    v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The commit ID of the merge base.')),
    ]),
  ),
  conflictMetadataList: v.intersect([
    ConflictMetadataListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of metadata for any conflicting files. If the specified merge strategy is FAST_FORWARD_MERGE, this list is always empty.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that can be used in a request to return the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type GetMergeConflictsOutputSchema = v.InferOutput<typeof GetMergeConflictsOutputSchema>

export const GetMergeConflictsInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where the pull request was created.'),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  mergeOption: v.intersect([
    MergeOptionTypeEnumSchema,
    v.pipe(
      v.any(),
      v.description('The merge option or strategy you want to use to merge the code. '),
    ),
  ]),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  maxConflictFiles: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of files to include in the output.')),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type GetMergeConflictsInputSchema = v.InferOutput<typeof GetMergeConflictsInputSchema>

export const InvalidDestinationCommitSpecifierExceptionSchema = v.any()

export type InvalidDestinationCommitSpecifierExceptionSchema = v.InferOutput<
  typeof InvalidDestinationCommitSpecifierExceptionSchema
>

export const InvalidSourceCommitSpecifierExceptionSchema = v.any()

export type InvalidSourceCommitSpecifierExceptionSchema = v.InferOutput<
  typeof InvalidSourceCommitSpecifierExceptionSchema
>

export const MergeOptionsSchema = v.array(MergeOptionTypeEnumSchema)

export type MergeOptionsSchema = v.InferOutput<typeof MergeOptionsSchema>

export const GetMergeOptionsOutputSchema = v.object({
  mergeOptions: v.intersect([
    MergeOptionsSchema,
    v.pipe(v.any(), v.description('The merge option or strategy used to merge the code.')),
  ]),
  sourceCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  destinationCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
      ),
    ),
  ]),
  baseCommitId: v.intersect([
    ObjectIdSchema,
    v.pipe(v.any(), v.description('The commit ID of the merge base.')),
  ]),
})

export type GetMergeOptionsOutputSchema = v.InferOutput<typeof GetMergeOptionsOutputSchema>

export const GetMergeOptionsInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository that contains the commits about which you want to get merge options.',
      ),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
})

export type GetMergeOptionsInputSchema = v.InferOutput<typeof GetMergeOptionsInputSchema>

export const GetPullRequestOutputSchema = v.object({
  pullRequest: v.intersect([
    PullRequestSchema,
    v.pipe(v.any(), v.description('Information about the specified pull request.')),
  ]),
})

export type GetPullRequestOutputSchema = v.InferOutput<typeof GetPullRequestOutputSchema>

export const GetPullRequestInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
})

export type GetPullRequestInputSchema = v.InferOutput<typeof GetPullRequestInputSchema>

export const ApprovalSchema = v.pipe(
  v.partial(
    v.object({
      userArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
      ]),
      approvalState: v.intersect([
        ApprovalStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the approval, APPROVE or REVOKE. REVOKE states are not stored.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns information about a specific approval on a pull request.'),
)

export type ApprovalSchema = v.InferOutput<typeof ApprovalSchema>

export const ApprovalListSchema = v.array(ApprovalSchema)

export type ApprovalListSchema = v.InferOutput<typeof ApprovalListSchema>

export const GetPullRequestApprovalStatesOutputSchema = v.partial(
  v.object({
    approvals: v.intersect([
      ApprovalListSchema,
      v.pipe(v.any(), v.description('Information about users who have approved the pull request.')),
    ]),
  }),
)

export type GetPullRequestApprovalStatesOutputSchema = v.InferOutput<
  typeof GetPullRequestApprovalStatesOutputSchema
>

export const GetPullRequestApprovalStatesInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(v.any(), v.description('The system-generated ID for the pull request.')),
  ]),
  revisionId: v.intersect([
    RevisionIdSchema,
    v.pipe(v.any(), v.description('The system-generated ID for the pull request revision.')),
  ]),
})

export type GetPullRequestApprovalStatesInputSchema = v.InferOutput<
  typeof GetPullRequestApprovalStatesInputSchema
>

export const GetPullRequestOverrideStateOutputSchema = v.partial(
  v.object({
    overridden: v.intersect([
      OverriddenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether a pull request has had its rules set aside (TRUE) or whether all approval rules still apply (FALSE).',
        ),
      ),
    ]),
    overrider: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
        ),
      ),
    ]),
  }),
)

export type GetPullRequestOverrideStateOutputSchema = v.InferOutput<
  typeof GetPullRequestOverrideStateOutputSchema
>

export const GetPullRequestOverrideStateInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the pull request for which you want to get information about whether approval rules have been set aside (overridden).',
      ),
    ),
  ]),
  revisionId: v.intersect([
    RevisionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the revision for the pull request. To retrieve the most recent revision ID, use <a>GetPullRequest</a>.',
      ),
    ),
  ]),
})

export type GetPullRequestOverrideStateInputSchema = v.InferOutput<
  typeof GetPullRequestOverrideStateInputSchema
>

export const GetRepositoryOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositoryMetadata: v.intersect([
        RepositoryMetadataSchema,
        v.pipe(v.any(), v.description('Information about the repository.')),
      ]),
    }),
  ),
  v.description('Represents the output of a get repository operation.'),
)

export type GetRepositoryOutputSchema = v.InferOutput<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository to get information about.')),
    ]),
  }),
  v.description('Represents the input of a get repository operation.'),
)

export type GetRepositoryInputSchema = v.InferOutput<typeof GetRepositoryInputSchema>

export const RepositoryTriggersConfigurationIdSchema = v.string()

export type RepositoryTriggersConfigurationIdSchema = v.InferOutput<
  typeof RepositoryTriggersConfigurationIdSchema
>

export const RepositoryTriggerNameSchema = v.string()

export type RepositoryTriggerNameSchema = v.InferOutput<typeof RepositoryTriggerNameSchema>

export const RepositoryTriggerCustomDataSchema = v.string()

export type RepositoryTriggerCustomDataSchema = v.InferOutput<
  typeof RepositoryTriggerCustomDataSchema
>

export const BranchNameListSchema = v.array(BranchNameSchema)

export type BranchNameListSchema = v.InferOutput<typeof BranchNameListSchema>

export const RepositoryTriggerEventEnumSchema = v.picklist([
  'all',
  'updateReference',
  'createReference',
  'deleteReference',
])

export type RepositoryTriggerEventEnumSchema = v.InferOutput<
  typeof RepositoryTriggerEventEnumSchema
>

export const RepositoryTriggerEventListSchema = v.array(RepositoryTriggerEventEnumSchema)

export type RepositoryTriggerEventListSchema = v.InferOutput<
  typeof RepositoryTriggerEventListSchema
>

export const RepositoryTriggerSchema = v.pipe(
  v.object({
    name: v.intersect([
      RepositoryTriggerNameSchema,
      v.pipe(v.any(), v.description('The name of the trigger.')),
    ]),
    destinationArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the resource that is the target for a trigger (for example, the ARN of a topic in Amazon SNS).',
        ),
      ),
    ]),
    customData: v.optional(
      v.intersect([
        RepositoryTriggerCustomDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Any custom data associated with the trigger to be included in the information sent to the target of the trigger.',
          ),
        ),
      ]),
    ),
    branches: v.optional(
      v.intersect([
        BranchNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The branches to be included in the trigger configuration. If you specify an empty array, the trigger applies to all branches.</p> <note> <p>Although no content is required in the array, you must include the array itself.</p> </note>',
          ),
        ),
      ]),
    ),
    events: v.intersect([
      RepositoryTriggerEventListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The repository events that cause the trigger to run actions in another service, such as sending a notification through Amazon SNS. </p> <note> <p>The valid value "all" cannot be used with any other values.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('Information about a trigger for a repository.'),
)

export type RepositoryTriggerSchema = v.InferOutput<typeof RepositoryTriggerSchema>

export const RepositoryTriggersListSchema = v.array(RepositoryTriggerSchema)

export type RepositoryTriggersListSchema = v.InferOutput<typeof RepositoryTriggersListSchema>

export const GetRepositoryTriggersOutputSchema = v.pipe(
  v.partial(
    v.object({
      configurationId: v.intersect([
        RepositoryTriggersConfigurationIdSchema,
        v.pipe(v.any(), v.description('The system-generated unique ID for the trigger.')),
      ]),
      triggers: v.intersect([
        RepositoryTriggersListSchema,
        v.pipe(
          v.any(),
          v.description('The JSON block of configuration information for each trigger.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a get repository triggers operation.'),
)

export type GetRepositoryTriggersOutputSchema = v.InferOutput<
  typeof GetRepositoryTriggersOutputSchema
>

export const GetRepositoryTriggersInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository for which the trigger is configured.'),
      ),
    ]),
  }),
  v.description('Represents the input of a get repository triggers operation.'),
)

export type GetRepositoryTriggersInputSchema = v.InferOutput<
  typeof GetRepositoryTriggersInputSchema
>

export const ApprovalRuleTemplateNameListSchema = v.array(ApprovalRuleTemplateNameSchema)

export type ApprovalRuleTemplateNameListSchema = v.InferOutput<
  typeof ApprovalRuleTemplateNameListSchema
>

export const ListApprovalRuleTemplatesOutputSchema = v.partial(
  v.object({
    approvalRuleTemplateNames: v.intersect([
      ApprovalRuleTemplateNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of all the approval rule templates found in the AWS Region for your AWS account.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that allows the operation to batch the next results of the operation.',
        ),
      ),
    ]),
  }),
)

export type ListApprovalRuleTemplatesOutputSchema = v.InferOutput<
  typeof ListApprovalRuleTemplatesOutputSchema
>

export const ListApprovalRuleTemplatesInputSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results.',
        ),
      ),
    ]),
  }),
)

export type ListApprovalRuleTemplatesInputSchema = v.InferOutput<
  typeof ListApprovalRuleTemplatesInputSchema
>

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = v.partial(
  v.object({
    approvalRuleTemplateNames: v.intersect([
      ApprovalRuleTemplateNameListSchema,
      v.pipe(
        v.any(),
        v.description('The names of all approval rule templates associated with the repository.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that allows the operation to batch the next results of the operation.',
        ),
      ),
    ]),
  }),
)

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = v.InferOutput<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema
>

export const ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository for which you want to list all associated approval rule templates.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results.',
        ),
      ),
    ]),
  ),
})

export type ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = v.InferOutput<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema
>

export const ListBranchesOutputSchema = v.pipe(
  v.partial(
    v.object({
      branches: v.intersect([
        BranchNameListSchema,
        v.pipe(v.any(), v.description('The list of branch names.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('An enumeration token that returns the batch of the results.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a list branches operation.'),
)

export type ListBranchesOutputSchema = v.InferOutput<typeof ListBranchesOutputSchema>

export const ListBranchesInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository that contains the branches.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('An enumeration token that allows the operation to batch the results.'),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a list branches operation.'),
)

export type ListBranchesInputSchema = v.InferOutput<typeof ListBranchesInputSchema>

export const PullRequestIdListSchema = v.array(PullRequestIdSchema)

export type PullRequestIdListSchema = v.InferOutput<typeof PullRequestIdListSchema>

export const ListPullRequestsOutputSchema = v.object({
  pullRequestIds: v.intersect([
    PullRequestIdListSchema,
    v.pipe(v.any(), v.description('The system-generated IDs of the pull requests.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that allows the operation to batch the next results of the operation.',
        ),
      ),
    ]),
  ),
})

export type ListPullRequestsOutputSchema = v.InferOutput<typeof ListPullRequestsOutputSchema>

export const ListPullRequestsInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository for which you want to list pull requests.'),
    ),
  ]),
  authorArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
        ),
      ),
    ]),
  ),
  pullRequestStatus: v.optional(
    v.intersect([
      PullRequestStatusEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results.',
        ),
      ),
    ]),
  ),
})

export type ListPullRequestsInputSchema = v.InferOutput<typeof ListPullRequestsInputSchema>

export const InvalidPullRequestStatusExceptionSchema = v.any()

export type InvalidPullRequestStatusExceptionSchema = v.InferOutput<
  typeof InvalidPullRequestStatusExceptionSchema
>

export const InvalidAuthorArnExceptionSchema = v.any()

export type InvalidAuthorArnExceptionSchema = v.InferOutput<typeof InvalidAuthorArnExceptionSchema>

export const AuthorDoesNotExistExceptionSchema = v.any()

export type AuthorDoesNotExistExceptionSchema = v.InferOutput<
  typeof AuthorDoesNotExistExceptionSchema
>

export const RepositoryNameIdPairSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name associated with the repository.')),
      ]),
      repositoryId: v.intersect([
        RepositoryIdSchema,
        v.pipe(v.any(), v.description('The ID associated with the repository.')),
      ]),
    }),
  ),
  v.description('Information about a repository name and ID.'),
)

export type RepositoryNameIdPairSchema = v.InferOutput<typeof RepositoryNameIdPairSchema>

export const RepositoryNameIdPairListSchema = v.array(RepositoryNameIdPairSchema)

export type RepositoryNameIdPairListSchema = v.InferOutput<typeof RepositoryNameIdPairListSchema>

export const ListRepositoriesOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositories: v.intersect([
        RepositoryNameIdPairListSchema,
        v.pipe(
          v.any(),
          v.description('Lists the repositories called by the list repositories operation.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a list repositories operation.'),
)

export type ListRepositoriesOutputSchema = v.InferOutput<typeof ListRepositoriesOutputSchema>

export const SortByEnumSchema = v.picklist(['repositoryName', 'lastModifiedDate'])

export type SortByEnumSchema = v.InferOutput<typeof SortByEnumSchema>

export const OrderEnumSchema = v.picklist(['ascending', 'descending'])

export type OrderEnumSchema = v.InferOutput<typeof OrderEnumSchema>

export const ListRepositoriesInputSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
          ),
        ),
      ]),
      sortBy: v.intersect([
        SortByEnumSchema,
        v.pipe(
          v.any(),
          v.description('The criteria used to sort the results of a list repositories operation.'),
        ),
      ]),
      order: v.intersect([
        OrderEnumSchema,
        v.pipe(
          v.any(),
          v.description('The order in which to sort the results of a list repositories operation.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the input of a list repositories operation.'),
)

export type ListRepositoriesInputSchema = v.InferOutput<typeof ListRepositoriesInputSchema>

export const InvalidSortByExceptionSchema = v.any()

export type InvalidSortByExceptionSchema = v.InferOutput<typeof InvalidSortByExceptionSchema>

export const InvalidOrderExceptionSchema = v.any()

export type InvalidOrderExceptionSchema = v.InferOutput<typeof InvalidOrderExceptionSchema>

export const ListRepositoriesForApprovalRuleTemplateOutputSchema = v.partial(
  v.object({
    repositoryNames: v.intersect([
      RepositoryNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of repository names that are associated with the specified approval rule template.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that allows the operation to batch the next results of the operation.',
        ),
      ),
    ]),
  }),
)

export type ListRepositoriesForApprovalRuleTemplateOutputSchema = v.InferOutput<
  typeof ListRepositoriesForApprovalRuleTemplateOutputSchema
>

export const ListRepositoriesForApprovalRuleTemplateInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the approval rule template for which you want to list repositories that are associated with that template.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A non-zero, non-negative integer used to limit the number of returned results.',
        ),
      ),
    ]),
  ),
})

export type ListRepositoriesForApprovalRuleTemplateInputSchema = v.InferOutput<
  typeof ListRepositoriesForApprovalRuleTemplateInputSchema
>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(
        v.any(),
        v.description('A list of tag key and value pairs associated with the specified resource.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that allows the operation to batch the next results of the operation.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutputSchema = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = v.string()

export type ResourceArnSchema = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceInputSchema = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ResourceArnRequiredExceptionSchema = v.any()

export type ResourceArnRequiredExceptionSchema = v.InferOutput<
  typeof ResourceArnRequiredExceptionSchema
>

export const InvalidResourceArnExceptionSchema = v.any()

export type InvalidResourceArnExceptionSchema = v.InferOutput<
  typeof InvalidResourceArnExceptionSchema
>

export const MergeBranchesByFastForwardOutputSchema = v.partial(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The commit ID of the merge in the destination or target branch.'),
      ),
    ]),
    treeId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The tree ID of the merge in the destination or target branch.'),
      ),
    ]),
  }),
)

export type MergeBranchesByFastForwardOutputSchema = v.InferOutput<
  typeof MergeBranchesByFastForwardOutputSchema
>

export const MergeBranchesByFastForwardInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where you want to merge two branches.'),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  targetBranch: v.optional(
    v.intersect([
      BranchNameSchema,
      v.pipe(v.any(), v.description('The branch where the merge is applied.')),
    ]),
  ),
})

export type MergeBranchesByFastForwardInputSchema = v.InferOutput<
  typeof MergeBranchesByFastForwardInputSchema
>

export const InvalidTargetBranchExceptionSchema = v.any()

export type InvalidTargetBranchExceptionSchema = v.InferOutput<
  typeof InvalidTargetBranchExceptionSchema
>

export const MergeBranchesBySquashOutputSchema = v.partial(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The commit ID of the merge in the destination or target branch.'),
      ),
    ]),
    treeId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The tree ID of the merge in the destination or target branch.'),
      ),
    ]),
  }),
)

export type MergeBranchesBySquashOutputSchema = v.InferOutput<
  typeof MergeBranchesBySquashOutputSchema
>

export const MergeBranchesBySquashInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where you want to merge two branches.'),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  targetBranch: v.optional(
    v.intersect([
      BranchNameSchema,
      v.pipe(v.any(), v.description('The branch where the merge is applied. ')),
    ]),
  ),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  authorName: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
        ),
      ),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(v.any(), v.description('The commit message for the merge.')),
    ]),
  ),
  keepEmptyFolders: v.optional(
    v.intersect([
      KeepEmptyFoldersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
        ),
      ),
    ]),
  ),
  conflictResolution: v.optional(
    v.intersect([
      ConflictResolutionSchema,
      v.pipe(
        v.any(),
        v.description(
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
        ),
      ),
    ]),
  ),
})

export type MergeBranchesBySquashInputSchema = v.InferOutput<
  typeof MergeBranchesBySquashInputSchema
>

export const MergeBranchesByThreeWayOutputSchema = v.partial(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The commit ID of the merge in the destination or target branch.'),
      ),
    ]),
    treeId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The tree ID of the merge in the destination or target branch.'),
      ),
    ]),
  }),
)

export type MergeBranchesByThreeWayOutputSchema = v.InferOutput<
  typeof MergeBranchesByThreeWayOutputSchema
>

export const MergeBranchesByThreeWayInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where you want to merge two branches.'),
    ),
  ]),
  sourceCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  destinationCommitSpecifier: v.intersect([
    CommitNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
      ),
    ),
  ]),
  targetBranch: v.optional(
    v.intersect([
      BranchNameSchema,
      v.pipe(v.any(), v.description('The branch where the merge is applied. ')),
    ]),
  ),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  authorName: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
        ),
      ),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description('The commit message to include in the commit information for the merge.'),
      ),
    ]),
  ),
  keepEmptyFolders: v.optional(
    v.intersect([
      KeepEmptyFoldersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
        ),
      ),
    ]),
  ),
  conflictResolution: v.optional(
    v.intersect([
      ConflictResolutionSchema,
      v.pipe(
        v.any(),
        v.description(
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
        ),
      ),
    ]),
  ),
})

export type MergeBranchesByThreeWayInputSchema = v.InferOutput<
  typeof MergeBranchesByThreeWayInputSchema
>

export const MergePullRequestByFastForwardOutputSchema = v.partial(
  v.object({
    pullRequest: v.intersect([
      PullRequestSchema,
      v.pipe(
        v.any(),
        v.description('Information about the specified pull request, including the merge.'),
      ),
    ]),
  }),
)

export type MergePullRequestByFastForwardOutputSchema = v.InferOutput<
  typeof MergePullRequestByFastForwardOutputSchema
>

export const MergePullRequestByFastForwardInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where the pull request was created.'),
    ),
  ]),
  sourceCommitId: v.optional(
    v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
        ),
      ),
    ]),
  ),
})

export type MergePullRequestByFastForwardInputSchema = v.InferOutput<
  typeof MergePullRequestByFastForwardInputSchema
>

export const TipOfSourceReferenceIsDifferentExceptionSchema = v.any()

export type TipOfSourceReferenceIsDifferentExceptionSchema = v.InferOutput<
  typeof TipOfSourceReferenceIsDifferentExceptionSchema
>

export const PullRequestApprovalRulesNotSatisfiedExceptionSchema = v.any()

export type PullRequestApprovalRulesNotSatisfiedExceptionSchema = v.InferOutput<
  typeof PullRequestApprovalRulesNotSatisfiedExceptionSchema
>

export const MergePullRequestBySquashOutputSchema = v.partial(
  v.object({ pullRequest: PullRequestSchema }),
)

export type MergePullRequestBySquashOutputSchema = v.InferOutput<
  typeof MergePullRequestBySquashOutputSchema
>

export const MergePullRequestBySquashInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where the pull request was created.'),
    ),
  ]),
  sourceCommitId: v.optional(
    v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
        ),
      ),
    ]),
  ),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description('The commit message to include in the commit information for the merge.'),
      ),
    ]),
  ),
  authorName: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
        ),
      ),
    ]),
  ),
  keepEmptyFolders: v.optional(
    v.intersect([
      KeepEmptyFoldersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
        ),
      ),
    ]),
  ),
  conflictResolution: v.optional(
    v.intersect([
      ConflictResolutionSchema,
      v.pipe(
        v.any(),
        v.description(
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
        ),
      ),
    ]),
  ),
})

export type MergePullRequestBySquashInputSchema = v.InferOutput<
  typeof MergePullRequestBySquashInputSchema
>

export const MergePullRequestByThreeWayOutputSchema = v.partial(
  v.object({ pullRequest: PullRequestSchema }),
)

export type MergePullRequestByThreeWayOutputSchema = v.InferOutput<
  typeof MergePullRequestByThreeWayOutputSchema
>

export const MergePullRequestByThreeWayInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where the pull request was created.'),
    ),
  ]),
  sourceCommitId: v.optional(
    v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
        ),
      ),
    ]),
  ),
  conflictDetailLevel: v.optional(
    v.intersect([
      ConflictDetailLevelTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
    ]),
  ),
  conflictResolutionStrategy: v.optional(
    v.intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description('The commit message to include in the commit information for the merge.'),
      ),
    ]),
  ),
  authorName: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
        ),
      ),
    ]),
  ),
  keepEmptyFolders: v.optional(
    v.intersect([
      KeepEmptyFoldersSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
        ),
      ),
    ]),
  ),
  conflictResolution: v.optional(
    v.intersect([
      ConflictResolutionSchema,
      v.pipe(
        v.any(),
        v.description(
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
        ),
      ),
    ]),
  ),
})

export type MergePullRequestByThreeWayInputSchema = v.InferOutput<
  typeof MergePullRequestByThreeWayInputSchema
>

export const OverridePullRequestApprovalRulesInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request for which you want to override all approval rule requirements. To get this information, use <a>GetPullRequest</a>.',
      ),
    ),
  ]),
  revisionId: v.intersect([
    RevisionIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the most recent revision of the pull request. You cannot override approval rules for anything but the most recent revision of a pull request. To get the revision ID, use GetPullRequest.',
      ),
    ),
  ]),
  overrideStatus: v.intersect([
    OverrideStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not stored.',
      ),
    ),
  ]),
})

export type OverridePullRequestApprovalRulesInputSchema = v.InferOutput<
  typeof OverridePullRequestApprovalRulesInputSchema
>

export const InvalidOverrideStatusExceptionSchema = v.any()

export type InvalidOverrideStatusExceptionSchema = v.InferOutput<
  typeof InvalidOverrideStatusExceptionSchema
>

export const OverrideStatusRequiredExceptionSchema = v.any()

export type OverrideStatusRequiredExceptionSchema = v.InferOutput<
  typeof OverrideStatusRequiredExceptionSchema
>

export const OverrideAlreadySetExceptionSchema = v.any()

export type OverrideAlreadySetExceptionSchema = v.InferOutput<
  typeof OverrideAlreadySetExceptionSchema
>

export const PostCommentForComparedCommitOutputSchema = v.partial(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository where you posted a comment on the comparison between commits.',
        ),
      ),
    ]),
    beforeCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'In the directionality you established, the full commit ID of the before commit.',
        ),
      ),
    ]),
    afterCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'In the directionality you established, the full commit ID of the after commit.',
        ),
      ),
    ]),
    beforeBlobId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('In the directionality you established, the blob ID of the before blob.'),
      ),
    ]),
    afterBlobId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('In the directionality you established, the blob ID of the after blob.'),
      ),
    ]),
    location: v.intersect([
      LocationSchema,
      v.pipe(
        v.any(),
        v.description('The location of the comment in the comparison between the two commits.'),
      ),
    ]),
    comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('The content of the comment you posted.')),
    ]),
  }),
)

export type PostCommentForComparedCommitOutputSchema = v.InferOutput<
  typeof PostCommentForComparedCommitOutputSchema
>

export const PostCommentForComparedCommitInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository where you want to post a comment on the comparison between commits.',
      ),
    ),
  ]),
  beforeCommitId: v.optional(
    v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'To establish the directionality of the comparison, the full commit ID of the before commit. Required for commenting on any commit unless that commit is the initial commit.',
        ),
      ),
    ]),
  ),
  afterCommitId: v.intersect([
    CommitIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'To establish the directionality of the comparison, the full commit ID of the after commit.',
      ),
    ),
  ]),
  location: v.optional(
    v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The location of the comparison where you want to comment.')),
    ]),
  ),
  content: v.intersect([
    ContentSchema,
    v.pipe(v.any(), v.description('The content of the comment you want to make.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
        ),
      ),
    ]),
  ),
})

export type PostCommentForComparedCommitInputSchema = v.InferOutput<
  typeof PostCommentForComparedCommitInputSchema
>

export const CommentContentRequiredExceptionSchema = v.any()

export type CommentContentRequiredExceptionSchema = v.InferOutput<
  typeof CommentContentRequiredExceptionSchema
>

export const CommentContentSizeLimitExceededExceptionSchema = v.any()

export type CommentContentSizeLimitExceededExceptionSchema = v.InferOutput<
  typeof CommentContentSizeLimitExceededExceptionSchema
>

export const InvalidFileLocationExceptionSchema = v.any()

export type InvalidFileLocationExceptionSchema = v.InferOutput<
  typeof InvalidFileLocationExceptionSchema
>

export const InvalidRelativeFileVersionEnumExceptionSchema = v.any()

export type InvalidRelativeFileVersionEnumExceptionSchema = v.InferOutput<
  typeof InvalidRelativeFileVersionEnumExceptionSchema
>

export const InvalidFilePositionExceptionSchema = v.any()

export type InvalidFilePositionExceptionSchema = v.InferOutput<
  typeof InvalidFilePositionExceptionSchema
>

export const BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = v.any()

export type BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = v.InferOutput<
  typeof BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema
>

export const PostCommentForPullRequestOutputSchema = v.partial(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you posted a comment on a pull request.'),
      ),
    ]),
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(v.any(), v.description('The system-generated ID of the pull request. ')),
    ]),
    beforeCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit in the source branch used to create the pull request, or in the case of an updated pull request, the full commit ID of the commit used to update the pull request.',
        ),
      ),
    ]),
    afterCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit in the destination branch where the pull request is merged.',
        ),
      ),
    ]),
    beforeBlobId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('In the directionality of the pull request, the blob ID of the before blob.'),
      ),
    ]),
    afterBlobId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('In the directionality of the pull request, the blob ID of the after blob.'),
      ),
    ]),
    location: v.intersect([
      LocationSchema,
      v.pipe(v.any(), v.description('The location of the change where you posted your comment.')),
    ]),
    comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('The content of the comment you posted.')),
    ]),
  }),
)

export type PostCommentForPullRequestOutputSchema = v.InferOutput<
  typeof PostCommentForPullRequestOutputSchema
>

export const PostCommentForPullRequestInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the repository where you want to post a comment on a pull request.',
      ),
    ),
  ]),
  beforeCommitId: v.intersect([
    CommitIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
      ),
    ),
  ]),
  afterCommitId: v.intersect([
    CommitIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The full commit ID of the commit in the source branch that is the current tip of the branch for the pull request when you post the comment.',
      ),
    ),
  ]),
  location: v.optional(
    v.intersect([
      LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the change where you want to post your comment. If no location is provided, the comment is posted as a general comment on the pull request difference between the before commit ID and the after commit ID.',
        ),
      ),
    ]),
  ),
  content: v.intersect([
    ContentSchema,
    v.pipe(v.any(), v.description('The content of your comment on the change.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
        ),
      ),
    ]),
  ),
})

export type PostCommentForPullRequestInputSchema = v.InferOutput<
  typeof PostCommentForPullRequestInputSchema
>

export const PostCommentReplyOutputSchema = v.partial(
  v.object({
    comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('Information about the reply to a comment.')),
    ]),
  }),
)

export type PostCommentReplyOutputSchema = v.InferOutput<typeof PostCommentReplyOutputSchema>

export const PostCommentReplyInputSchema = v.object({
  inReplyTo: v.intersect([
    CommentIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the comment to which you want to reply. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
      ),
    ),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
        ),
      ),
    ]),
  ),
  content: v.intersect([
    ContentSchema,
    v.pipe(v.any(), v.description('The contents of your reply to a comment.')),
  ]),
})

export type PostCommentReplyInputSchema = v.InferOutput<typeof PostCommentReplyInputSchema>

export const PutCommentReactionInputSchema = v.object({
  commentId: v.intersect([
    CommentIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the comment to which you want to add or update a reaction.'),
    ),
  ]),
  reactionValue: v.intersect([
    ReactionValueSchema,
    v.pipe(
      v.any(),
      v.description(
        'The emoji reaction you want to add or update. To remove a reaction, provide a value of blank or null. You can also provide the value of none. For information about emoji reaction values supported in AWS CodeCommit, see the <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-commit-comment.html#emoji-reaction-table">AWS CodeCommit User Guide</a>.',
      ),
    ),
  ]),
})

export type PutCommentReactionInputSchema = v.InferOutput<typeof PutCommentReactionInputSchema>

export const InvalidReactionValueExceptionSchema = v.any()

export type InvalidReactionValueExceptionSchema = v.InferOutput<
  typeof InvalidReactionValueExceptionSchema
>

export const ReactionValueRequiredExceptionSchema = v.any()

export type ReactionValueRequiredExceptionSchema = v.InferOutput<
  typeof ReactionValueRequiredExceptionSchema
>

export const ReactionLimitExceededExceptionSchema = v.any()

export type ReactionLimitExceededExceptionSchema = v.InferOutput<
  typeof ReactionLimitExceededExceptionSchema
>

export const PutFileOutputSchema = v.object({
  commitId: v.intersect([
    ObjectIdSchema,
    v.pipe(v.any(), v.description('The full SHA ID of the commit that contains this file change.')),
  ]),
  blobId: v.intersect([
    ObjectIdSchema,
    v.pipe(v.any(), v.description('The ID of the blob, which is its SHA-1 pointer.')),
  ]),
  treeId: v.intersect([
    ObjectIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The full SHA-1 pointer of the tree information for the commit that contains this file change.',
      ),
    ),
  ]),
})

export type PutFileOutputSchema = v.InferOutput<typeof PutFileOutputSchema>

export const PutFileInputSchema = v.object({
  repositoryName: v.intersect([
    RepositoryNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the repository where you want to add or update the file.'),
    ),
  ]),
  branchName: v.intersect([
    BranchNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the branch where you want to add or update the file. If this is an empty repository, this branch is created.',
      ),
    ),
  ]),
  fileContent: v.intersect([
    FileContentSchema,
    v.pipe(v.any(), v.description('The content of the file, in binary object format. ')),
  ]),
  filePath: v.intersect([
    PathSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The name of the file you want to add or update, including the relative path to the file in the repository.</p> <note> <p>If the path does not currently exist in the repository, the path is created as part of adding the file.</p> </note>',
      ),
    ),
  ]),
  fileMode: v.optional(
    v.intersect([
      FileModeTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file mode permissions of the blob. Valid file mode permissions are listed here.',
        ),
      ),
    ]),
  ),
  parentCommitId: v.optional(
    v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The full commit ID of the head commit in the branch where you want to add or update the file. If this is an empty repository, no commit ID is required. If this is not an empty repository, a commit ID is required. </p> <p>The commit ID must match the ID of the head commit at the time of the operation. Otherwise, an error occurs, and the file is not added or updated.</p>',
        ),
      ),
    ]),
  ),
  commitMessage: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'A message about why this file was added or updated. Although it is optional, a message makes the commit history for your repository more useful.',
        ),
      ),
    ]),
  ),
  name: v.optional(
    v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the person adding or updating the file. Although it is optional, a name makes the commit history for your repository more useful.',
        ),
      ),
    ]),
  ),
  email: v.optional(
    v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description('An email address for the person adding or updating the file.'),
      ),
    ]),
  ),
})

export type PutFileInputSchema = v.InferOutput<typeof PutFileInputSchema>

export const FileContentRequiredExceptionSchema = v.any()

export type FileContentRequiredExceptionSchema = v.InferOutput<
  typeof FileContentRequiredExceptionSchema
>

export const SameFileContentExceptionSchema = v.any()

export type SameFileContentExceptionSchema = v.InferOutput<typeof SameFileContentExceptionSchema>

export const PutRepositoryTriggersOutputSchema = v.pipe(
  v.partial(
    v.object({
      configurationId: v.intersect([
        RepositoryTriggersConfigurationIdSchema,
        v.pipe(
          v.any(),
          v.description('The system-generated unique ID for the create or update operation.'),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a put repository triggers operation.'),
)

export type PutRepositoryTriggersOutputSchema = v.InferOutput<
  typeof PutRepositoryTriggersOutputSchema
>

export const PutRepositoryTriggersInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you want to create or update the trigger.'),
      ),
    ]),
    triggers: v.intersect([
      RepositoryTriggersListSchema,
      v.pipe(
        v.any(),
        v.description('The JSON block of configuration information for each trigger.'),
      ),
    ]),
  }),
  v.description('Represents the input of a put repository triggers operation.'),
)

export type PutRepositoryTriggersInputSchema = v.InferOutput<
  typeof PutRepositoryTriggersInputSchema
>

export const RepositoryTriggersListRequiredExceptionSchema = v.any()

export type RepositoryTriggersListRequiredExceptionSchema = v.InferOutput<
  typeof RepositoryTriggersListRequiredExceptionSchema
>

export const MaximumRepositoryTriggersExceededExceptionSchema = v.any()

export type MaximumRepositoryTriggersExceededExceptionSchema = v.InferOutput<
  typeof MaximumRepositoryTriggersExceededExceptionSchema
>

export const InvalidRepositoryTriggerNameExceptionSchema = v.any()

export type InvalidRepositoryTriggerNameExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryTriggerNameExceptionSchema
>

export const InvalidRepositoryTriggerDestinationArnExceptionSchema = v.any()

export type InvalidRepositoryTriggerDestinationArnExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryTriggerDestinationArnExceptionSchema
>

export const InvalidRepositoryTriggerRegionExceptionSchema = v.any()

export type InvalidRepositoryTriggerRegionExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryTriggerRegionExceptionSchema
>

export const InvalidRepositoryTriggerCustomDataExceptionSchema = v.any()

export type InvalidRepositoryTriggerCustomDataExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryTriggerCustomDataExceptionSchema
>

export const MaximumBranchesExceededExceptionSchema = v.any()

export type MaximumBranchesExceededExceptionSchema = v.InferOutput<
  typeof MaximumBranchesExceededExceptionSchema
>

export const InvalidRepositoryTriggerBranchNameExceptionSchema = v.any()

export type InvalidRepositoryTriggerBranchNameExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryTriggerBranchNameExceptionSchema
>

export const InvalidRepositoryTriggerEventsExceptionSchema = v.any()

export type InvalidRepositoryTriggerEventsExceptionSchema = v.InferOutput<
  typeof InvalidRepositoryTriggerEventsExceptionSchema
>

export const RepositoryTriggerNameRequiredExceptionSchema = v.any()

export type RepositoryTriggerNameRequiredExceptionSchema = v.InferOutput<
  typeof RepositoryTriggerNameRequiredExceptionSchema
>

export const RepositoryTriggerDestinationArnRequiredExceptionSchema = v.any()

export type RepositoryTriggerDestinationArnRequiredExceptionSchema = v.InferOutput<
  typeof RepositoryTriggerDestinationArnRequiredExceptionSchema
>

export const RepositoryTriggerBranchNameListRequiredExceptionSchema = v.any()

export type RepositoryTriggerBranchNameListRequiredExceptionSchema = v.InferOutput<
  typeof RepositoryTriggerBranchNameListRequiredExceptionSchema
>

export const RepositoryTriggerEventsListRequiredExceptionSchema = v.any()

export type RepositoryTriggerEventsListRequiredExceptionSchema = v.InferOutput<
  typeof RepositoryTriggerEventsListRequiredExceptionSchema
>

export const TagResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
      ),
    ),
  ]),
  tags: v.intersect([
    TagsMapSchema,
    v.pipe(v.any(), v.description('The key-value pair to use when tagging this repository.')),
  ]),
})

export type TagResourceInputSchema = v.InferOutput<typeof TagResourceInputSchema>

export const TagsMapRequiredExceptionSchema = v.any()

export type TagsMapRequiredExceptionSchema = v.InferOutput<typeof TagsMapRequiredExceptionSchema>

export const RepositoryTriggerNameListSchema = v.array(RepositoryTriggerNameSchema)

export type RepositoryTriggerNameListSchema = v.InferOutput<typeof RepositoryTriggerNameListSchema>

export const RepositoryTriggerExecutionFailureMessageSchema = v.string()

export type RepositoryTriggerExecutionFailureMessageSchema = v.InferOutput<
  typeof RepositoryTriggerExecutionFailureMessageSchema
>

export const RepositoryTriggerExecutionFailureSchema = v.pipe(
  v.partial(
    v.object({
      trigger: v.intersect([
        RepositoryTriggerNameSchema,
        v.pipe(v.any(), v.description('The name of the trigger that did not run.')),
      ]),
      failureMessage: v.intersect([
        RepositoryTriggerExecutionFailureMessageSchema,
        v.pipe(v.any(), v.description('Message information about the trigger that did not run.')),
      ]),
    }),
  ),
  v.description('A trigger failed to run.'),
)

export type RepositoryTriggerExecutionFailureSchema = v.InferOutput<
  typeof RepositoryTriggerExecutionFailureSchema
>

export const RepositoryTriggerExecutionFailureListSchema = v.array(
  RepositoryTriggerExecutionFailureSchema,
)

export type RepositoryTriggerExecutionFailureListSchema = v.InferOutput<
  typeof RepositoryTriggerExecutionFailureListSchema
>

export const TestRepositoryTriggersOutputSchema = v.pipe(
  v.partial(
    v.object({
      successfulExecutions: v.intersect([
        RepositoryTriggerNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of triggers that were successfully tested. This list provides the names of the triggers that were successfully tested, separated by commas.',
          ),
        ),
      ]),
      failedExecutions: v.intersect([
        RepositoryTriggerExecutionFailureListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of triggers that were not tested. This list provides the names of the triggers that could not be tested, separated by commas.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the output of a test repository triggers operation.'),
)

export type TestRepositoryTriggersOutputSchema = v.InferOutput<
  typeof TestRepositoryTriggersOutputSchema
>

export const TestRepositoryTriggersInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository in which to test the triggers.')),
    ]),
    triggers: v.intersect([
      RepositoryTriggersListSchema,
      v.pipe(v.any(), v.description('The list of triggers to test.')),
    ]),
  }),
  v.description('Represents the input of a test repository triggers operation.'),
)

export type TestRepositoryTriggersInputSchema = v.InferOutput<
  typeof TestRepositoryTriggersInputSchema
>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagKeysListSchema = v.array(TagKeySchema)

export type TagKeysListSchema = v.InferOutput<typeof TagKeysListSchema>

export const UntagResourceInputSchema = v.object({
  resourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to which you want to remove tags.',
      ),
    ),
  ]),
  tagKeys: v.intersect([
    TagKeysListSchema,
    v.pipe(
      v.any(),
      v.description('The tag key for each tag that you want to remove from the resource.'),
    ),
  ]),
})

export type UntagResourceInputSchema = v.InferOutput<typeof UntagResourceInputSchema>

export const TagKeysListRequiredExceptionSchema = v.any()

export type TagKeysListRequiredExceptionSchema = v.InferOutput<
  typeof TagKeysListRequiredExceptionSchema
>

export const InvalidTagKeysListExceptionSchema = v.any()

export type InvalidTagKeysListExceptionSchema = v.InferOutput<
  typeof InvalidTagKeysListExceptionSchema
>

export const UpdateApprovalRuleTemplateContentOutputSchema = v.object({
  approvalRuleTemplate: ApprovalRuleTemplateSchema,
})

export type UpdateApprovalRuleTemplateContentOutputSchema = v.InferOutput<
  typeof UpdateApprovalRuleTemplateContentOutputSchema
>

export const UpdateApprovalRuleTemplateContentInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the approval rule template where you want to update the content of the rule. ',
      ),
    ),
  ]),
  newRuleContent: v.intersect([
    ApprovalRuleTemplateContentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The content that replaces the existing content of the rule. Content statements must be complete. You cannot provide only the changes.',
      ),
    ),
  ]),
  existingRuleContentSha256: v.optional(
    v.intersect([
      RuleContentSha256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
        ),
      ),
    ]),
  ),
})

export type UpdateApprovalRuleTemplateContentInputSchema = v.InferOutput<
  typeof UpdateApprovalRuleTemplateContentInputSchema
>

export const InvalidRuleContentSha256ExceptionSchema = v.any()

export type InvalidRuleContentSha256ExceptionSchema = v.InferOutput<
  typeof InvalidRuleContentSha256ExceptionSchema
>

export const UpdateApprovalRuleTemplateDescriptionOutputSchema = v.object({
  approvalRuleTemplate: v.intersect([
    ApprovalRuleTemplateSchema,
    v.pipe(
      v.any(),
      v.description('The structure and content of the updated approval rule template.'),
    ),
  ]),
})

export type UpdateApprovalRuleTemplateDescriptionOutputSchema = v.InferOutput<
  typeof UpdateApprovalRuleTemplateDescriptionOutputSchema
>

export const UpdateApprovalRuleTemplateDescriptionInputSchema = v.object({
  approvalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the template for which you want to update the description.'),
    ),
  ]),
  approvalRuleTemplateDescription: v.intersect([
    ApprovalRuleTemplateDescriptionSchema,
    v.pipe(v.any(), v.description('The updated description of the approval rule template.')),
  ]),
})

export type UpdateApprovalRuleTemplateDescriptionInputSchema = v.InferOutput<
  typeof UpdateApprovalRuleTemplateDescriptionInputSchema
>

export const UpdateApprovalRuleTemplateNameOutputSchema = v.object({
  approvalRuleTemplate: v.intersect([
    ApprovalRuleTemplateSchema,
    v.pipe(
      v.any(),
      v.description('The structure and content of the updated approval rule template.'),
    ),
  ]),
})

export type UpdateApprovalRuleTemplateNameOutputSchema = v.InferOutput<
  typeof UpdateApprovalRuleTemplateNameOutputSchema
>

export const UpdateApprovalRuleTemplateNameInputSchema = v.object({
  oldApprovalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(v.any(), v.description('The current name of the approval rule template.')),
  ]),
  newApprovalRuleTemplateName: v.intersect([
    ApprovalRuleTemplateNameSchema,
    v.pipe(v.any(), v.description('The new name you want to apply to the approval rule template.')),
  ]),
})

export type UpdateApprovalRuleTemplateNameInputSchema = v.InferOutput<
  typeof UpdateApprovalRuleTemplateNameInputSchema
>

export const UpdateCommentOutputSchema = v.partial(
  v.object({
    comment: v.intersect([
      CommentSchema,
      v.pipe(v.any(), v.description('Information about the updated comment.')),
    ]),
  }),
)

export type UpdateCommentOutputSchema = v.InferOutput<typeof UpdateCommentOutputSchema>

export const UpdateCommentInputSchema = v.object({
  commentId: v.intersect([
    CommentIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the comment you want to update. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
      ),
    ),
  ]),
  content: v.intersect([
    ContentSchema,
    v.pipe(
      v.any(),
      v.description('The updated content to replace the existing content of the comment.'),
    ),
  ]),
})

export type UpdateCommentInputSchema = v.InferOutput<typeof UpdateCommentInputSchema>

export const CommentNotCreatedByCallerExceptionSchema = v.any()

export type CommentNotCreatedByCallerExceptionSchema = v.InferOutput<
  typeof CommentNotCreatedByCallerExceptionSchema
>

export const UpdateDefaultBranchInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository to set or change the default branch for.'),
      ),
    ]),
    defaultBranchName: v.intersect([
      BranchNameSchema,
      v.pipe(v.any(), v.description('The name of the branch to set as the default.')),
    ]),
  }),
  v.description('Represents the input of an update default branch operation.'),
)

export type UpdateDefaultBranchInputSchema = v.InferOutput<typeof UpdateDefaultBranchInputSchema>

export const UpdatePullRequestApprovalRuleContentOutputSchema = v.object({
  approvalRule: v.intersect([
    ApprovalRuleSchema,
    v.pipe(v.any(), v.description('Information about the updated approval rule.')),
  ]),
})

export type UpdatePullRequestApprovalRuleContentOutputSchema = v.InferOutput<
  typeof UpdatePullRequestApprovalRuleContentOutputSchema
>

export const UpdatePullRequestApprovalRuleContentInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
  ]),
  approvalRuleName: v.intersect([
    ApprovalRuleNameSchema,
    v.pipe(v.any(), v.description('The name of the approval rule you want to update.')),
  ]),
  existingRuleContentSha256: v.optional(
    v.intersect([
      RuleContentSha256Schema,
      v.pipe(
        v.any(),
        v.description(
          'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
        ),
      ),
    ]),
  ),
  newRuleContent: v.intersect([
    ApprovalRuleContentSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The updated content for the approval rule.</p> <note> <p>When you update the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
      ),
    ),
  ]),
})

export type UpdatePullRequestApprovalRuleContentInputSchema = v.InferOutput<
  typeof UpdatePullRequestApprovalRuleContentInputSchema
>

export const ApprovalRuleDoesNotExistExceptionSchema = v.any()

export type ApprovalRuleDoesNotExistExceptionSchema = v.InferOutput<
  typeof ApprovalRuleDoesNotExistExceptionSchema
>

export const CannotModifyApprovalRuleFromTemplateExceptionSchema = v.any()

export type CannotModifyApprovalRuleFromTemplateExceptionSchema = v.InferOutput<
  typeof CannotModifyApprovalRuleFromTemplateExceptionSchema
>

export const UpdatePullRequestApprovalStateInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
  ]),
  revisionId: v.intersect([
    RevisionIdSchema,
    v.pipe(v.any(), v.description('The system-generated ID of the revision.')),
  ]),
  approvalState: v.intersect([
    ApprovalStateSchema,
    v.pipe(
      v.any(),
      v.description('The approval state to associate with the user on the pull request.'),
    ),
  ]),
})

export type UpdatePullRequestApprovalStateInputSchema = v.InferOutput<
  typeof UpdatePullRequestApprovalStateInputSchema
>

export const InvalidApprovalStateExceptionSchema = v.any()

export type InvalidApprovalStateExceptionSchema = v.InferOutput<
  typeof InvalidApprovalStateExceptionSchema
>

export const ApprovalStateRequiredExceptionSchema = v.any()

export type ApprovalStateRequiredExceptionSchema = v.InferOutput<
  typeof ApprovalStateRequiredExceptionSchema
>

export const PullRequestCannotBeApprovedByAuthorExceptionSchema = v.any()

export type PullRequestCannotBeApprovedByAuthorExceptionSchema = v.InferOutput<
  typeof PullRequestCannotBeApprovedByAuthorExceptionSchema
>

export const MaximumNumberOfApprovalsExceededExceptionSchema = v.any()

export type MaximumNumberOfApprovalsExceededExceptionSchema = v.InferOutput<
  typeof MaximumNumberOfApprovalsExceededExceptionSchema
>

export const UpdatePullRequestDescriptionOutputSchema = v.object({
  pullRequest: v.intersect([
    PullRequestSchema,
    v.pipe(v.any(), v.description('Information about the updated pull request.')),
  ]),
})

export type UpdatePullRequestDescriptionOutputSchema = v.InferOutput<
  typeof UpdatePullRequestDescriptionOutputSchema
>

export const UpdatePullRequestDescriptionInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  description: v.intersect([
    DescriptionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The updated content of the description for the pull request. This content replaces the existing description.',
      ),
    ),
  ]),
})

export type UpdatePullRequestDescriptionInputSchema = v.InferOutput<
  typeof UpdatePullRequestDescriptionInputSchema
>

export const UpdatePullRequestStatusOutputSchema = v.object({
  pullRequest: v.intersect([
    PullRequestSchema,
    v.pipe(v.any(), v.description('Information about the pull request.')),
  ]),
})

export type UpdatePullRequestStatusOutputSchema = v.InferOutput<
  typeof UpdatePullRequestStatusOutputSchema
>

export const UpdatePullRequestStatusInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  pullRequestStatus: v.intersect([
    PullRequestStatusEnumSchema,
    v.pipe(
      v.any(),
      v.description(
        'The status of the pull request. The only valid operations are to update the status from <code>OPEN</code> to <code>OPEN</code>, <code>OPEN</code> to <code>CLOSED</code> or from <code>CLOSED</code> to <code>CLOSED</code>.',
      ),
    ),
  ]),
})

export type UpdatePullRequestStatusInputSchema = v.InferOutput<
  typeof UpdatePullRequestStatusInputSchema
>

export const InvalidPullRequestStatusUpdateExceptionSchema = v.any()

export type InvalidPullRequestStatusUpdateExceptionSchema = v.InferOutput<
  typeof InvalidPullRequestStatusUpdateExceptionSchema
>

export const PullRequestStatusRequiredExceptionSchema = v.any()

export type PullRequestStatusRequiredExceptionSchema = v.InferOutput<
  typeof PullRequestStatusRequiredExceptionSchema
>

export const UpdatePullRequestTitleOutputSchema = v.object({
  pullRequest: v.intersect([
    PullRequestSchema,
    v.pipe(v.any(), v.description('Information about the updated pull request.')),
  ]),
})

export type UpdatePullRequestTitleOutputSchema = v.InferOutput<
  typeof UpdatePullRequestTitleOutputSchema
>

export const UpdatePullRequestTitleInputSchema = v.object({
  pullRequestId: v.intersect([
    PullRequestIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      ),
    ),
  ]),
  title: v.intersect([
    TitleSchema,
    v.pipe(
      v.any(),
      v.description('The updated title of the pull request. This replaces the existing title.'),
    ),
  ]),
})

export type UpdatePullRequestTitleInputSchema = v.InferOutput<
  typeof UpdatePullRequestTitleInputSchema
>

export const UpdateRepositoryDescriptionInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository to set or change the comment or description for.',
        ),
      ),
    ]),
    repositoryDescription: v.optional(
      v.intersect([
        RepositoryDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new comment or description for the specified repository. Repository descriptions are limited to 1,000 characters.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of an update repository description operation.'),
)

export type UpdateRepositoryDescriptionInputSchema = v.InferOutput<
  typeof UpdateRepositoryDescriptionInputSchema
>

export const UpdateRepositoryNameInputSchema = v.pipe(
  v.object({
    oldName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The current name of the repository.')),
    ]),
    newName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The new name for the repository.')),
    ]),
  }),
  v.description('Represents the input of an update repository description operation.'),
)

export type UpdateRepositoryNameInputSchema = v.InferOutput<typeof UpdateRepositoryNameInputSchema>
