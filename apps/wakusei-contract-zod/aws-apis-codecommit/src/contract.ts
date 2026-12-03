import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ApprovalRuleTemplateNameSchema,
  ArnSchema,
  AssociateApprovalRuleTemplateWithRepositoryInputSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema,
  BatchDescribeMergeConflictsInputSchema,
  BatchDescribeMergeConflictsOutputSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
  BatchGetCommitsInputSchema,
  BatchGetCommitsOutputSchema,
  BatchGetRepositoriesInputSchema,
  BatchGetRepositoriesOutputSchema,
  CommentIdSchema,
  CommitIdSchema,
  CommitNameSchema,
  ConflictDetailLevelTypeEnumSchema,
  ConflictResolutionStrategyTypeEnumSchema,
  CreateApprovalRuleTemplateInputSchema,
  CreateApprovalRuleTemplateOutputSchema,
  CreateBranchInputSchema,
  CreateCommitInputSchema,
  CreateCommitOutputSchema,
  CreatePullRequestApprovalRuleInputSchema,
  CreatePullRequestApprovalRuleOutputSchema,
  CreatePullRequestInputSchema,
  CreatePullRequestOutputSchema,
  CreateRepositoryInputSchema,
  CreateRepositoryOutputSchema,
  CreateUnreferencedMergeCommitInputSchema,
  CreateUnreferencedMergeCommitOutputSchema,
  DeleteApprovalRuleTemplateInputSchema,
  DeleteApprovalRuleTemplateOutputSchema,
  DeleteBranchInputSchema,
  DeleteBranchOutputSchema,
  DeleteCommentContentInputSchema,
  DeleteCommentContentOutputSchema,
  DeleteFileInputSchema,
  DeleteFileOutputSchema,
  DeletePullRequestApprovalRuleInputSchema,
  DeletePullRequestApprovalRuleOutputSchema,
  DeleteRepositoryInputSchema,
  DeleteRepositoryOutputSchema,
  DescribeMergeConflictsOutputSchema,
  DescribePullRequestEventsOutputSchema,
  DisassociateApprovalRuleTemplateFromRepositoryInputSchema,
  EvaluatePullRequestApprovalRulesInputSchema,
  EvaluatePullRequestApprovalRulesOutputSchema,
  GetApprovalRuleTemplateInputSchema,
  GetApprovalRuleTemplateOutputSchema,
  GetBlobInputSchema,
  GetBlobOutputSchema,
  GetBranchInputSchema,
  GetBranchOutputSchema,
  GetCommentInputSchema,
  GetCommentOutputSchema,
  GetCommentReactionsOutputSchema,
  GetCommentsForComparedCommitOutputSchema,
  GetCommentsForPullRequestOutputSchema,
  GetCommitInputSchema,
  GetCommitOutputSchema,
  GetDifferencesOutputSchema,
  GetFileInputSchema,
  GetFileOutputSchema,
  GetFolderInputSchema,
  GetFolderOutputSchema,
  GetMergeCommitInputSchema,
  GetMergeCommitOutputSchema,
  GetMergeConflictsOutputSchema,
  GetMergeOptionsInputSchema,
  GetMergeOptionsOutputSchema,
  GetPullRequestApprovalStatesInputSchema,
  GetPullRequestApprovalStatesOutputSchema,
  GetPullRequestInputSchema,
  GetPullRequestOutputSchema,
  GetPullRequestOverrideStateInputSchema,
  GetPullRequestOverrideStateOutputSchema,
  GetRepositoryInputSchema,
  GetRepositoryOutputSchema,
  GetRepositoryTriggersInputSchema,
  GetRepositoryTriggersOutputSchema,
  ListApprovalRuleTemplatesOutputSchema,
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  ListBranchesOutputSchema,
  ListPullRequestsOutputSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
  ListRepositoriesOutputSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  MergeBranchesByFastForwardInputSchema,
  MergeBranchesByFastForwardOutputSchema,
  MergeBranchesBySquashInputSchema,
  MergeBranchesBySquashOutputSchema,
  MergeBranchesByThreeWayInputSchema,
  MergeBranchesByThreeWayOutputSchema,
  MergeOptionTypeEnumSchema,
  MergePullRequestByFastForwardInputSchema,
  MergePullRequestByFastForwardOutputSchema,
  MergePullRequestBySquashInputSchema,
  MergePullRequestBySquashOutputSchema,
  MergePullRequestByThreeWayInputSchema,
  MergePullRequestByThreeWayOutputSchema,
  OrderEnumSchema,
  OverridePullRequestApprovalRulesInputSchema,
  PathSchema,
  PostCommentForComparedCommitInputSchema,
  PostCommentForComparedCommitOutputSchema,
  PostCommentForPullRequestInputSchema,
  PostCommentForPullRequestOutputSchema,
  PostCommentReplyInputSchema,
  PostCommentReplyOutputSchema,
  PullRequestEventTypeSchema,
  PullRequestIdSchema,
  PullRequestStatusEnumSchema,
  PutCommentReactionInputSchema,
  PutFileInputSchema,
  PutFileOutputSchema,
  PutRepositoryTriggersInputSchema,
  PutRepositoryTriggersOutputSchema,
  RepositoryNameSchema,
  SortByEnumSchema,
  TagResourceInputSchema,
  TestRepositoryTriggersInputSchema,
  TestRepositoryTriggersOutputSchema,
  UntagResourceInputSchema,
  UpdateApprovalRuleTemplateContentInputSchema,
  UpdateApprovalRuleTemplateContentOutputSchema,
  UpdateApprovalRuleTemplateDescriptionInputSchema,
  UpdateApprovalRuleTemplateDescriptionOutputSchema,
  UpdateApprovalRuleTemplateNameInputSchema,
  UpdateApprovalRuleTemplateNameOutputSchema,
  UpdateCommentInputSchema,
  UpdateCommentOutputSchema,
  UpdateDefaultBranchInputSchema,
  UpdatePullRequestApprovalRuleContentInputSchema,
  UpdatePullRequestApprovalRuleContentOutputSchema,
  UpdatePullRequestApprovalStateInputSchema,
  UpdatePullRequestDescriptionInputSchema,
  UpdatePullRequestDescriptionOutputSchema,
  UpdatePullRequestStatusInputSchema,
  UpdatePullRequestStatusOutputSchema,
  UpdatePullRequestTitleInputSchema,
  UpdatePullRequestTitleOutputSchema,
  UpdateRepositoryDescriptionInputSchema,
  UpdateRepositoryNameInputSchema,
} from './components'

export const contract = {
  postXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.AssociateApprovalRuleTemplateWithRepository',
      description:
        'Creates an association between an approval rule template and a specified repository. Then, the next time a pull request is created in the repository where the destination reference (if specified) matches the destination reference (branch) for the pull request, an approval rule that matches the template conditions is automatically created for that pull request. If no destination references are specified in the template, an approval rule that matches the template contents is created for all pull requests in that repository.',
      successDescription: 'Success',
    })
    .input(AssociateApprovalRuleTemplateWithRepositoryInputSchema),
  postXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
      description:
        'Creates an association between an approval rule template and one or more specified repositories. ',
      successDescription: 'Success',
    })
    .input(BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema)
    .output(BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema),
  postXAmzTargetCodeCommit20150413BatchDescribeMergeConflicts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
      description:
        'Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy.',
      successDescription: 'Success',
    })
    .input(BatchDescribeMergeConflictsInputSchema)
    .output(BatchDescribeMergeConflictsOutputSchema),
  postXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
      description:
        'Removes the association between an approval rule template and one or more specified repositories. ',
      successDescription: 'Success',
    })
    .input(BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema)
    .output(BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema),
  postXAmzTargetCodeCommit20150413BatchGetCommits: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
      description: 'Returns information about the contents of one or more commits in a repository.',
      successDescription: 'Success',
    })
    .input(BatchGetCommitsInputSchema)
    .output(BatchGetCommitsOutputSchema),
  postXAmzTargetCodeCommit20150413BatchGetRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.BatchGetRepositories',
      description:
        '<p>Returns information about one or more repositories.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
      successDescription: 'Success',
    })
    .input(BatchGetRepositoriesInputSchema)
    .output(BatchGetRepositoriesOutputSchema),
  postXAmzTargetCodeCommit20150413CreateApprovalRuleTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
      description:
        'Creates a template for approval rules that can then be associated with one or more repositories in your AWS account. When you associate a template with a repository, AWS CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see <a>AssociateApprovalRuleTemplateWithRepository</a>.',
      successDescription: 'Success',
    })
    .input(CreateApprovalRuleTemplateInputSchema)
    .output(CreateApprovalRuleTemplateOutputSchema),
  postXAmzTargetCodeCommit20150413CreateBranch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.CreateBranch',
      description:
        "<p>Creates a branch in a repository and points the branch to a commit.</p> <note> <p>Calling the create branch operation does not set a repository's default branch. To do this, call the update default branch operation.</p> </note>",
      successDescription: 'Success',
    })
    .input(CreateBranchInputSchema),
  postXAmzTargetCodeCommit20150413CreateCommit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.CreateCommit',
      description: 'Creates a commit for a repository on the tip of a specified branch.',
      successDescription: 'Success',
    })
    .input(CreateCommitInputSchema)
    .output(CreateCommitOutputSchema),
  postXAmzTargetCodeCommit20150413CreatePullRequest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequest',
      description: 'Creates a pull request in the specified repository.',
      successDescription: 'Success',
    })
    .input(CreatePullRequestInputSchema)
    .output(CreatePullRequestOutputSchema),
  postXAmzTargetCodeCommit20150413CreatePullRequestApprovalRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
      description: 'Creates an approval rule for a pull request.',
      successDescription: 'Success',
    })
    .input(CreatePullRequestApprovalRuleInputSchema)
    .output(CreatePullRequestApprovalRuleOutputSchema),
  postXAmzTargetCodeCommit20150413CreateRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.CreateRepository',
      description: 'Creates a new, empty repository.',
      successDescription: 'Success',
    })
    .input(CreateRepositoryInputSchema)
    .output(CreateRepositoryOutputSchema),
  postXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
      description:
        '<p>Creates an unreferenced commit that represents the result of merging two branches using a specified merge strategy. This can help you determine the outcome of a potential merge. This API cannot be used with the fast-forward merge strategy because that strategy does not create a merge commit.</p> <note> <p>This unreferenced merge commit can only be accessed using the GetCommit API or through git commands such as git fetch. To retrieve this commit, you must specify its commit ID or otherwise reference it.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateUnreferencedMergeCommitInputSchema)
    .output(CreateUnreferencedMergeCommitOutputSchema),
  postXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
      description:
        'Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template.',
      successDescription: 'Success',
    })
    .input(DeleteApprovalRuleTemplateInputSchema)
    .output(DeleteApprovalRuleTemplateOutputSchema),
  postXAmzTargetCodeCommit20150413DeleteBranch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
      description:
        'Deletes a branch from a repository, unless that branch is the default branch for the repository. ',
      successDescription: 'Success',
    })
    .input(DeleteBranchInputSchema)
    .output(DeleteBranchOutputSchema),
  postXAmzTargetCodeCommit20150413DeleteCommentContent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DeleteCommentContent',
      description:
        'Deletes the content of a comment made on a change, file, or commit in a repository.',
      successDescription: 'Success',
    })
    .input(DeleteCommentContentInputSchema)
    .output(DeleteCommentContentOutputSchema),
  postXAmzTargetCodeCommit20150413DeleteFile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DeleteFile',
      description:
        'Deletes a specified file from a specified branch. A commit is created on the branch that contains the revision. The file still exists in the commits earlier to the commit that contains the deletion.',
      successDescription: 'Success',
    })
    .input(DeleteFileInputSchema)
    .output(DeleteFileOutputSchema),
  postXAmzTargetCodeCommit20150413DeletePullRequestApprovalRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DeletePullRequestApprovalRule',
      description:
        'Deletes an approval rule from a specified pull request. Approval rules can be deleted from a pull request only if the pull request is open, and if the approval rule was created specifically for a pull request and not generated from an approval rule template associated with the repository where the pull request was created. You cannot delete an approval rule from a merged or closed pull request.',
      successDescription: 'Success',
    })
    .input(DeletePullRequestApprovalRuleInputSchema)
    .output(DeletePullRequestApprovalRuleOutputSchema),
  postXAmzTargetCodeCommit20150413DeleteRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DeleteRepository',
      description:
        '<p>Deletes a repository. If a specified repository was already deleted, a null repository ID is returned.</p> <important> <p>Deleting a repository also deletes all associated objects and metadata. After a repository is deleted, all future push calls to the deleted repository fail.</p> </important>',
      successDescription: 'Success',
    })
    .input(DeleteRepositoryInputSchema)
    .output(DeleteRepositoryOutputSchema),
  postXAmzTargetCodeCommit20150413DescribeMergeConflicts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
      description:
        'Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. If the merge option for the attempted merge is specified as FAST_FORWARD_MERGE, an exception is thrown.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxMergeHunks: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the repository where you want to get information about a merge conflict.',
            }),
        ),
        destinationCommitSpecifier: z.intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
            }),
        ),
        sourceCommitSpecifier: z.intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
            }),
        ),
        mergeOption: z.intersection(
          MergeOptionTypeEnumSchema,
          z
            .any()
            .meta({
              description: 'The merge option or strategy you want to use to merge the code.',
            }),
        ),
        filePath: z.intersection(
          PathSchema,
          z
            .any()
            .meta({ description: 'The path of the target files used to describe the conflicts. ' }),
        ),
        conflictDetailLevel: z
          .intersection(
            ConflictDetailLevelTypeEnumSchema,
            z
              .any()
              .meta({
                description:
                  'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
              }),
          )
          .exactOptional(),
        conflictResolutionStrategy: z
          .intersection(
            ConflictResolutionStrategyTypeEnumSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMergeConflictsOutputSchema),
  postXAmzTargetCodeCommit20150413DescribePullRequestEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DescribePullRequestEvents',
      description: 'Returns information about one or more pull request events.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        pullRequestId: z.intersection(
          PullRequestIdSchema,
          z
            .any()
            .meta({
              description:
                'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
            }),
        ),
        pullRequestEventType: z
          .intersection(
            PullRequestEventTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Optional. The pull request event type about which you want to return information.',
              }),
          )
          .exactOptional(),
        actorArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePullRequestEventsOutputSchema),
  postXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
      description:
        'Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association.',
      successDescription: 'Success',
    })
    .input(DisassociateApprovalRuleTemplateFromRepositoryInputSchema),
  postXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
      description:
        'Evaluates whether a pull request has met all the conditions specified in its associated approval rules.',
      successDescription: 'Success',
    })
    .input(EvaluatePullRequestApprovalRulesInputSchema)
    .output(EvaluatePullRequestApprovalRulesOutputSchema),
  postXAmzTargetCodeCommit20150413GetApprovalRuleTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
      description: 'Returns information about a specified approval rule template.',
      successDescription: 'Success',
    })
    .input(GetApprovalRuleTemplateInputSchema)
    .output(GetApprovalRuleTemplateOutputSchema),
  postXAmzTargetCodeCommit20150413GetBlob: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetBlob',
      description: 'Returns the base-64 encoded content of an individual blob in a repository.',
      successDescription: 'Success',
    })
    .input(GetBlobInputSchema)
    .output(GetBlobOutputSchema),
  postXAmzTargetCodeCommit20150413GetBranch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetBranch',
      description:
        'Returns information about a repository branch, including its name and the last commit ID.',
      successDescription: 'Success',
    })
    .input(GetBranchInputSchema)
    .output(GetBranchOutputSchema),
  postXAmzTargetCodeCommit20150413GetComment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetComment',
      description:
        '<p>Returns the content of a comment made on a change, file, or commit in a repository. </p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetCommentInputSchema)
    .output(GetCommentOutputSchema),
  postXAmzTargetCodeCommit20150413GetCommentReactions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetCommentReactions',
      description:
        'Returns information about reactions to a specified comment ID. Reactions from users who have been deleted will not be included in the count.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        commentId: z.intersection(
          CommentIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the comment for which you want to get reactions information.',
            }),
        ),
        reactionUserArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetCommentReactionsOutputSchema),
  postXAmzTargetCodeCommit20150413GetCommentsForComparedCommit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForComparedCommit',
      description:
        '<p>Returns information about comments made on the comparison between two commits.</p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({ description: 'The name of the repository where you want to compare commits.' }),
        ),
        beforeCommitId: z
          .intersection(
            CommitIdSchema,
            z
              .any()
              .meta({
                description:
                  'To establish the directionality of the comparison, the full commit ID of the before commit.',
              }),
          )
          .exactOptional(),
        afterCommitId: z.intersection(
          CommitIdSchema,
          z
            .any()
            .meta({
              description:
                'To establish the directionality of the comparison, the full commit ID of the after commit.',
            }),
        ),
      }),
    )
    .output(GetCommentsForComparedCommitOutputSchema),
  postXAmzTargetCodeCommit20150413GetCommentsForPullRequest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetCommentsForPullRequest',
      description:
        '<p>Returns comments made on a pull request.</p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        pullRequestId: z.intersection(
          PullRequestIdSchema,
          z
            .any()
            .meta({
              description:
                'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
            }),
        ),
        repositoryName: z
          .intersection(
            RepositoryNameSchema,
            z
              .any()
              .meta({ description: 'The name of the repository that contains the pull request.' }),
          )
          .exactOptional(),
        beforeCommitId: z
          .intersection(
            CommitIdSchema,
            z
              .any()
              .meta({
                description:
                  'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
              }),
          )
          .exactOptional(),
        afterCommitId: z
          .intersection(
            CommitIdSchema,
            z
              .any()
              .meta({
                description:
                  'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetCommentsForPullRequestOutputSchema),
  postXAmzTargetCodeCommit20150413GetCommit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetCommit',
      description:
        'Returns information about a commit, including commit message and committer information.',
      successDescription: 'Success',
    })
    .input(GetCommitInputSchema)
    .output(GetCommitOutputSchema),
  postXAmzTargetCodeCommit20150413GetDifferences: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetDifferences',
      description:
        'Returns information about the differences in a valid commit specifier (such as a branch, tag, HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified path.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({ description: 'The name of the repository where you want to get differences.' }),
        ),
        beforeCommitSpecifier: z
          .intersection(
            CommitNameSchema,
            z
              .any()
              .meta({
                description:
                  'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
              }),
          )
          .exactOptional(),
        afterCommitSpecifier: z.intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
            }),
        ),
        beforePath: z
          .intersection(
            PathSchema,
            z
              .any()
              .meta({
                description:
                  'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
              }),
          )
          .exactOptional(),
        afterPath: z
          .intersection(
            PathSchema,
            z
              .any()
              .meta({
                description:
                  'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetDifferencesOutputSchema),
  postXAmzTargetCodeCommit20150413GetFile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetFile',
      description: 'Returns the base-64 encoded contents of a specified file and its metadata.',
      successDescription: 'Success',
    })
    .input(GetFileInputSchema)
    .output(GetFileOutputSchema),
  postXAmzTargetCodeCommit20150413GetFolder: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetFolder',
      description: 'Returns the contents of a specified folder in a repository.',
      successDescription: 'Success',
    })
    .input(GetFolderInputSchema)
    .output(GetFolderOutputSchema),
  postXAmzTargetCodeCommit20150413GetMergeCommit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetMergeCommit',
      description: 'Returns information about a specified merge commit.',
      successDescription: 'Success',
    })
    .input(GetMergeCommitInputSchema)
    .output(GetMergeCommitOutputSchema),
  postXAmzTargetCodeCommit20150413GetMergeConflicts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
      description:
        'Returns information about merge conflicts between the before and after commit IDs for a pull request in a repository.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxConflictFiles: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the repository where the pull request was created.',
            }),
        ),
        destinationCommitSpecifier: z.intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
            }),
        ),
        sourceCommitSpecifier: z.intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
            }),
        ),
        mergeOption: z.intersection(
          MergeOptionTypeEnumSchema,
          z
            .any()
            .meta({
              description: 'The merge option or strategy you want to use to merge the code. ',
            }),
        ),
        conflictDetailLevel: z
          .intersection(
            ConflictDetailLevelTypeEnumSchema,
            z
              .any()
              .meta({
                description:
                  'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
              }),
          )
          .exactOptional(),
        conflictResolutionStrategy: z
          .intersection(
            ConflictResolutionStrategyTypeEnumSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetMergeConflictsOutputSchema),
  postXAmzTargetCodeCommit20150413GetMergeOptions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetMergeOptions',
      description:
        'Returns information about the merge options available for merging two specified branches. For details about why a merge option is not available, use GetMergeConflicts or DescribeMergeConflicts.',
      successDescription: 'Success',
    })
    .input(GetMergeOptionsInputSchema)
    .output(GetMergeOptionsOutputSchema),
  postXAmzTargetCodeCommit20150413GetPullRequest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetPullRequest',
      description: 'Gets information about a pull request in a specified repository.',
      successDescription: 'Success',
    })
    .input(GetPullRequestInputSchema)
    .output(GetPullRequestOutputSchema),
  postXAmzTargetCodeCommit20150413GetPullRequestApprovalStates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
      description:
        'Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them.',
      successDescription: 'Success',
    })
    .input(GetPullRequestApprovalStatesInputSchema)
    .output(GetPullRequestApprovalStatesOutputSchema),
  postXAmzTargetCodeCommit20150413GetPullRequestOverrideState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
      description:
        'Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
      successDescription: 'Success',
    })
    .input(GetPullRequestOverrideStateInputSchema)
    .output(GetPullRequestOverrideStateOutputSchema),
  postXAmzTargetCodeCommit20150413GetRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetRepository',
      description:
        '<p>Returns information about a repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetRepositoryInputSchema)
    .output(GetRepositoryOutputSchema),
  postXAmzTargetCodeCommit20150413GetRepositoryTriggers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.GetRepositoryTriggers',
      description: 'Gets information about triggers configured for a repository.',
      successDescription: 'Success',
    })
    .input(GetRepositoryTriggersInputSchema)
    .output(GetRepositoryTriggersOutputSchema),
  postXAmzTargetCodeCommit20150413ListApprovalRuleTemplates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
      description:
        'Lists all approval rule templates in the specified AWS Region in your AWS account. If an AWS Region is not specified, the AWS Region where you are signed in is used.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListApprovalRuleTemplatesOutputSchema),
  postXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
      description:
        'Lists all approval rule templates that are associated with a specified repository.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the repository for which you want to list all associated approval rule templates.',
            }),
        ),
      }),
    )
    .output(ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema),
  postXAmzTargetCodeCommit20150413ListBranches: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.ListBranches',
      description: 'Gets information about one or more branches in a repository.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The name of the repository that contains the branches.' }),
        ),
      }),
    )
    .output(ListBranchesOutputSchema),
  postXAmzTargetCodeCommit20150413ListPullRequests: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.ListPullRequests',
      description:
        'Returns a list of pull requests for a specified repository. The return list can be refined by pull request status or pull request author ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the repository for which you want to list pull requests.',
            }),
        ),
        authorArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
              }),
          )
          .exactOptional(),
        pullRequestStatus: z
          .intersection(
            PullRequestStatusEnumSchema,
            z
              .any()
              .meta({
                description:
                  'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPullRequestsOutputSchema),
  postXAmzTargetCodeCommit20150413ListRepositories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
      description: 'Gets information about one or more repositories.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        sortBy: z
          .intersection(
            SortByEnumSchema,
            z
              .any()
              .meta({
                description:
                  'The criteria used to sort the results of a list repositories operation.',
              }),
          )
          .exactOptional(),
        order: z
          .intersection(
            OrderEnumSchema,
            z
              .any()
              .meta({
                description:
                  'The order in which to sort the results of a list repositories operation.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRepositoriesOutputSchema),
  postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
      description: 'Lists all repositories associated with the specified approval rule template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        approvalRuleTemplateName: z.intersection(
          ApprovalRuleTemplateNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the approval rule template for which you want to list repositories that are associated with that template.',
            }),
        ),
      }),
    )
    .output(ListRepositoriesForApprovalRuleTemplateOutputSchema),
  postXAmzTargetCodeCommit20150413ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.ListTagsForResource',
      description:
        'Gets information about AWS tags for a specified Amazon Resource Name (ARN) in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the<i> AWS CodeCommit User Guide</i>.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetCodeCommit20150413MergeBranchesByFastForward: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
      description: 'Merges two branches using the fast-forward merge strategy.',
      successDescription: 'Success',
    })
    .input(MergeBranchesByFastForwardInputSchema)
    .output(MergeBranchesByFastForwardOutputSchema),
  postXAmzTargetCodeCommit20150413MergeBranchesBySquash: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
      description: 'Merges two branches using the squash merge strategy.',
      successDescription: 'Success',
    })
    .input(MergeBranchesBySquashInputSchema)
    .output(MergeBranchesBySquashOutputSchema),
  postXAmzTargetCodeCommit20150413MergeBranchesByThreeWay: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
      description: 'Merges two specified branches using the three-way merge strategy.',
      successDescription: 'Success',
    })
    .input(MergeBranchesByThreeWayInputSchema)
    .output(MergeBranchesByThreeWayOutputSchema),
  postXAmzTargetCodeCommit20150413MergePullRequestByFastForward: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
      description:
        'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the fast-forward merge strategy. If the merge is successful, it closes the pull request.',
      successDescription: 'Success',
    })
    .input(MergePullRequestByFastForwardInputSchema)
    .output(MergePullRequestByFastForwardOutputSchema),
  postXAmzTargetCodeCommit20150413MergePullRequestBySquash: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
      description:
        'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the squash merge strategy. If the merge is successful, it closes the pull request.',
      successDescription: 'Success',
    })
    .input(MergePullRequestBySquashInputSchema)
    .output(MergePullRequestBySquashOutputSchema),
  postXAmzTargetCodeCommit20150413MergePullRequestByThreeWay: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
      description:
        'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the three-way merge strategy. If the merge is successful, it closes the pull request.',
      successDescription: 'Success',
    })
    .input(MergePullRequestByThreeWayInputSchema)
    .output(MergePullRequestByThreeWayOutputSchema),
  postXAmzTargetCodeCommit20150413OverridePullRequestApprovalRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
      description:
        'Sets aside (overrides) all approval rule requirements for a specified pull request.',
      successDescription: 'Success',
    })
    .input(OverridePullRequestApprovalRulesInputSchema),
  postXAmzTargetCodeCommit20150413PostCommentForComparedCommit: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.PostCommentForComparedCommit',
      description: 'Posts a comment on the comparison between two commits.',
      successDescription: 'Success',
    })
    .input(PostCommentForComparedCommitInputSchema)
    .output(PostCommentForComparedCommitOutputSchema),
  postXAmzTargetCodeCommit20150413PostCommentForPullRequest: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.PostCommentForPullRequest',
      description: 'Posts a comment on a pull request.',
      successDescription: 'Success',
    })
    .input(PostCommentForPullRequestInputSchema)
    .output(PostCommentForPullRequestOutputSchema),
  postXAmzTargetCodeCommit20150413PostCommentReply: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.PostCommentReply',
      description:
        'Posts a comment in reply to an existing comment on a comparison between commits or a pull request.',
      successDescription: 'Success',
    })
    .input(PostCommentReplyInputSchema)
    .output(PostCommentReplyOutputSchema),
  postXAmzTargetCodeCommit20150413PutCommentReaction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.PutCommentReaction',
      description:
        'Adds or updates a reaction to a specified comment for the user whose identity is used to make the request. You can only add or update a reaction for yourself. You cannot add, modify, or delete a reaction for another user.',
      successDescription: 'Success',
    })
    .input(PutCommentReactionInputSchema),
  postXAmzTargetCodeCommit20150413PutFile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.PutFile',
      description:
        'Adds or updates a file in a branch in an AWS CodeCommit repository, and generates a commit for the addition in the specified branch.',
      successDescription: 'Success',
    })
    .input(PutFileInputSchema)
    .output(PutFileOutputSchema),
  postXAmzTargetCodeCommit20150413PutRepositoryTriggers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.PutRepositoryTriggers',
      description: 'Replaces all triggers for a repository. Used to create or delete triggers.',
      successDescription: 'Success',
    })
    .input(PutRepositoryTriggersInputSchema)
    .output(PutRepositoryTriggersOutputSchema),
  postXAmzTargetCodeCommit20150413TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.TagResource',
      description:
        'Adds or updates tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema),
  postXAmzTargetCodeCommit20150413TestRepositoryTriggers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
      description:
        'Tests the functionality of repository triggers by sending information to the trigger target. If real data is available in the repository, the test sends data from the last commit. If no data is available, sample data is generated.',
      successDescription: 'Success',
    })
    .input(TestRepositoryTriggersInputSchema)
    .output(TestRepositoryTriggersOutputSchema),
  postXAmzTargetCodeCommit20150413UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UntagResource',
      description:
        'Removes tags for a resource in AWS CodeCommit. For a list of valid resources in AWS CodeCommit, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/auth-and-access-control-iam-access-control-identity-based.html#arn-formats">CodeCommit Resources and Operations</a> in the <i>AWS CodeCommit User Guide</i>.',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema),
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
      description:
        'Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined.',
      successDescription: 'Success',
    })
    .input(UpdateApprovalRuleTemplateContentInputSchema)
    .output(UpdateApprovalRuleTemplateContentOutputSchema),
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
      description: 'Updates the description for a specified approval rule template.',
      successDescription: 'Success',
    })
    .input(UpdateApprovalRuleTemplateDescriptionInputSchema)
    .output(UpdateApprovalRuleTemplateDescriptionOutputSchema),
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateName: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
      description: 'Updates the name of a specified approval rule template.',
      successDescription: 'Success',
    })
    .input(UpdateApprovalRuleTemplateNameInputSchema)
    .output(UpdateApprovalRuleTemplateNameOutputSchema),
  postXAmzTargetCodeCommit20150413UpdateComment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdateComment',
      description: 'Replaces the contents of a comment.',
      successDescription: 'Success',
    })
    .input(UpdateCommentInputSchema)
    .output(UpdateCommentOutputSchema),
  postXAmzTargetCodeCommit20150413UpdateDefaultBranch: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdateDefaultBranch',
      description:
        '<p>Sets or changes the default branch name for the specified repository.</p> <note> <p>If you use this operation to change the default branch name to the current default branch name, a success message is returned even though the default branch did not change.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateDefaultBranchInputSchema),
  postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
      description:
        'Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. ',
      successDescription: 'Success',
    })
    .input(UpdatePullRequestApprovalRuleContentInputSchema)
    .output(UpdatePullRequestApprovalRuleContentOutputSchema),
  postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
      description:
        "Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.",
      successDescription: 'Success',
    })
    .input(UpdatePullRequestApprovalStateInputSchema),
  postXAmzTargetCodeCommit20150413UpdatePullRequestDescription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestDescription',
      description: 'Replaces the contents of the description of a pull request.',
      successDescription: 'Success',
    })
    .input(UpdatePullRequestDescriptionInputSchema)
    .output(UpdatePullRequestDescriptionOutputSchema),
  postXAmzTargetCodeCommit20150413UpdatePullRequestStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestStatus',
      description: 'Updates the status of a pull request. ',
      successDescription: 'Success',
    })
    .input(UpdatePullRequestStatusInputSchema)
    .output(UpdatePullRequestStatusOutputSchema),
  postXAmzTargetCodeCommit20150413UpdatePullRequestTitle: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestTitle',
      description: 'Replaces the title of a pull request.',
      successDescription: 'Success',
    })
    .input(UpdatePullRequestTitleInputSchema)
    .output(UpdatePullRequestTitleOutputSchema),
  postXAmzTargetCodeCommit20150413UpdateRepositoryDescription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryDescription',
      description:
        '<p>Sets or changes the comment or description for a repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateRepositoryDescriptionInputSchema),
  postXAmzTargetCodeCommit20150413UpdateRepositoryName: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName',
      description:
        'Renames a repository. The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the AWS CodeCommit User Guide.',
      successDescription: 'Success',
    })
    .input(UpdateRepositoryNameInputSchema),
}
