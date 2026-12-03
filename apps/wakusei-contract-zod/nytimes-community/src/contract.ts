import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getUserContentByDateJson: oc
    .route({ method: 'GET', path: '/user-content/by-date.json', summary: 'Comments by Date' })
    .input(z.object({ date: z.string().exactOptional() }))
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        debug: z.object({ version: z.number().exactOptional() }).exactOptional(),
        results: z
          .object({
            api_timestamp: z.string().exactOptional(),
            comments: z
              .array(
                z.object({
                  approveDate: z.string().exactOptional(),
                  assetID: z.int().exactOptional(),
                  assetURL: z.string().exactOptional(),
                  commentBody: z.string().exactOptional(),
                  commentID: z.int().exactOptional(),
                  commentSequence: z.int().exactOptional(),
                  commentTitle: z.string().exactOptional(),
                  commentType: z.string().exactOptional(),
                  createDate: z.string().exactOptional(),
                  editorsSelection: z.int().exactOptional(),
                  lft: z.int().exactOptional(),
                  parentID: z.any().nullable().exactOptional(),
                  recommendationCount: z.int().exactOptional(),
                  replies: z.array(z.object({})).exactOptional(),
                  replyCount: z.int().exactOptional(),
                  rgt: z.int().exactOptional(),
                  status: z.string().exactOptional(),
                  statusID: z.int().exactOptional(),
                  updateDate: z.string().exactOptional(),
                  userDisplayName: z.string().exactOptional(),
                  userID: z.int().exactOptional(),
                  userLocation: z.string().exactOptional(),
                  userTitle: z.string().exactOptional(),
                  userURL: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
            totalCommentsFound: z.int().exactOptional(),
            totalCommentsReturned: z.int().exactOptional(),
          })
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  getUserContentRecentJson: oc
    .route({ method: 'GET', path: '/user-content/recent.json', summary: 'Recent User Comments' })
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        debug: z.object({ version: z.number().exactOptional() }).exactOptional(),
        results: z
          .object({
            api_timestamp: z.string().exactOptional(),
            comments: z
              .array(
                z.object({
                  approveDate: z.string().exactOptional(),
                  asset: z
                    .object({
                      'all-properties': z
                        .array(
                          z.object({
                            description: z.string().exactOptional(),
                            name: z.string().exactOptional(),
                            properties: z.array(z.object({})).exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      assetID: z.int().exactOptional(),
                      assetTitle: z.string().exactOptional(),
                      assetURL: z.string().exactOptional(),
                      createDate: z.string().exactOptional(),
                      labels: z.array(z.object({})).exactOptional(),
                      properties: z
                        .object({
                          'automoderation-on': z
                            .object({
                              groupID: z.int().exactOptional(),
                              taxonomyID: z.int().exactOptional(),
                            })
                            .exactOptional(),
                          'comment-list-sort-editors': z
                            .object({
                              groupID: z.int().exactOptional(),
                              taxonomyID: z.int().exactOptional(),
                            })
                            .exactOptional(),
                          'reached-max-com-off': z
                            .object({
                              groupID: z.int().exactOptional(),
                              taxonomyID: z.int().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      source: z.string().exactOptional(),
                      taxonomy: z.string().exactOptional(),
                      text: z.array(z.object({})).exactOptional(),
                      updateDate: z.string().exactOptional(),
                      vendorID: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  assetID: z.int().exactOptional(),
                  commentBody: z.string().exactOptional(),
                  commentID: z.int().exactOptional(),
                  commentSequence: z.int().exactOptional(),
                  commentTitle: z.string().exactOptional(),
                  commentType: z.string().exactOptional(),
                  createDate: z.string().exactOptional(),
                  display_name: z.string().exactOptional(),
                  editorsSelection: z.int().exactOptional(),
                  location: z.string().exactOptional(),
                  parentID: z.any().nullable().exactOptional(),
                  recommendationCount: z.int().exactOptional(),
                  replies: z.array(z.object({})).exactOptional(),
                  status: z.string().exactOptional(),
                  statusID: z.int().exactOptional(),
                  updateDate: z.string().exactOptional(),
                  userDisplayName: z.string().exactOptional(),
                  userID: z.int().exactOptional(),
                  userLocation: z.string().exactOptional(),
                  userTitle: z.string().exactOptional(),
                  userURL: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            totalCommentsReturned: z.int().exactOptional(),
          })
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  getUserContentUrlJson: oc
    .route({ method: 'GET', path: '/user-content/url.json', summary: 'Comments by URL' })
    .input(z.object({ url: z.string().exactOptional() }))
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        debug: z.object({ version: z.number().exactOptional() }).exactOptional(),
        results: z
          .object({
            api_timestamp: z.string().exactOptional(),
            callerID: z.any().nullable().exactOptional(),
            comments: z
              .array(
                z.object({
                  approveDate: z.string().exactOptional(),
                  commentBody: z.string().exactOptional(),
                  commentID: z.int().exactOptional(),
                  commentSequence: z.int().exactOptional(),
                  commentTitle: z.string().exactOptional(),
                  commentType: z.string().exactOptional(),
                  createDate: z.string().exactOptional(),
                  depth: z.int().exactOptional(),
                  editorsSelection: z.boolean().exactOptional(),
                  parentID: z.any().nullable().exactOptional(),
                  parentUserDisplayName: z.any().nullable().exactOptional(),
                  permID: z.string().exactOptional(),
                  picURL: z.string().exactOptional(),
                  recommendations: z.int().exactOptional(),
                  recommendedFlag: z.any().nullable().exactOptional(),
                  replies: z.array(z.any()).exactOptional(),
                  replyCount: z.int().exactOptional(),
                  reportAbuseFlag: z.any().nullable().exactOptional(),
                  sharing: z.int().exactOptional(),
                  status: z.string().exactOptional(),
                  timespeople: z.int().exactOptional(),
                  trusted: z.int().exactOptional(),
                  updateDate: z.string().exactOptional(),
                  userDisplayName: z.string().exactOptional(),
                  userID: z.int().exactOptional(),
                  userLocation: z.string().exactOptional(),
                  userTitle: z.any().nullable().exactOptional(),
                  userURL: z.any().nullable().exactOptional(),
                }),
              )
              .exactOptional(),
            depthLimit: z.int().exactOptional(),
            filter: z.string().nullable().exactOptional(),
            page: z.int().exactOptional(),
            replyLimit: z.int().exactOptional(),
            sort: z.string().exactOptional(),
            totalCommentsFound: z.int().exactOptional(),
            totalCommentsReturned: z.int().exactOptional(),
            totalEditorsSelectionFound: z.int().exactOptional(),
            totalEditorsSelectionReturned: z.int().exactOptional(),
            totalParentCommentsFound: z.int().exactOptional(),
            totalParentCommentsReturned: z.int().exactOptional(),
            totalRecommendationsFound: z.int().exactOptional(),
            totalRecommendationsReturned: z.int().exactOptional(),
            totalReplyCommentsFound: z.int().exactOptional(),
            totalReplyCommentsReturned: z.int().exactOptional(),
            totalReporterReplyCommentsFound: z.int().exactOptional(),
            totalReporterReplyCommentsReturned: z.int().exactOptional(),
          })
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  getUserContentUserJson: oc
    .route({ method: 'GET', path: '/user-content/user.json', summary: 'Comments by User' })
    .input(
      z.object({
        userID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        debug: z.object({ version: z.number().exactOptional() }).exactOptional(),
        results: z
          .object({
            api_timestamp: z.string().exactOptional(),
            comments: z
              .array(
                z.object({
                  approveDate: z.string().exactOptional(),
                  asset: z
                    .object({
                      'all-properties': z
                        .array(
                          z.object({
                            description: z.string().exactOptional(),
                            name: z.string().exactOptional(),
                            properties: z.array(z.object({})).exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      assetID: z.int().exactOptional(),
                      assetTitle: z.string().exactOptional(),
                      assetURL: z.string().exactOptional(),
                      createDate: z.string().exactOptional(),
                      labels: z
                        .array(
                          z.object({
                            labelID: z.int().exactOptional(),
                            labelName: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      properties: z
                        .object({
                          'automoderation-off': z
                            .object({
                              groupID: z.int().exactOptional(),
                              taxonomyID: z.int().exactOptional(),
                            })
                            .exactOptional(),
                          'comment-list-sort-approvedate-desc': z
                            .object({
                              groupID: z.int().exactOptional(),
                              taxonomyID: z.int().exactOptional(),
                            })
                            .exactOptional(),
                          'reached-max-com-on': z
                            .object({
                              groupID: z.int().exactOptional(),
                              taxonomyID: z.int().exactOptional(),
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      source: z.string().exactOptional(),
                      taxonomy: z.string().exactOptional(),
                      text: z.array(z.object({})).exactOptional(),
                      updateDate: z.string().exactOptional(),
                      vendorID: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  commentBody: z.string().exactOptional(),
                  commentID: z.int().exactOptional(),
                  commentSequence: z.int().exactOptional(),
                  commentTitle: z.string().exactOptional(),
                  commentType: z.string().exactOptional(),
                  createDate: z.string().exactOptional(),
                  editorsSelection: z.boolean().exactOptional(),
                  labels: z.array(z.object({})).exactOptional(),
                  parentID: z.any().nullable().exactOptional(),
                  permid: z.int().exactOptional(),
                  picURL: z.string().exactOptional(),
                  recommendations: z.int().exactOptional(),
                  replies: z.array(z.object({})).exactOptional(),
                  replyCount: z.int().exactOptional(),
                  status: z.string().exactOptional(),
                  updateDate: z.string().exactOptional(),
                  userDisplayName: z.any().nullable().exactOptional(),
                  userID: z.int().exactOptional(),
                  userLocation: z.any().nullable().exactOptional(),
                  userSubmittedDisplayName: z.string().exactOptional(),
                  userSubmittedLocation: z.string().exactOptional(),
                  userSubmittedTitle: z.any().nullable().exactOptional(),
                  userSubmittedURL: z.any().nullable().exactOptional(),
                  userTitle: z.any().nullable().exactOptional(),
                  userURL: z.any().nullable().exactOptional(),
                }),
              )
              .exactOptional(),
            totalCommentsFound: z.int().exactOptional(),
            totalCommentsReturned: z.int().exactOptional(),
          })
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
}
