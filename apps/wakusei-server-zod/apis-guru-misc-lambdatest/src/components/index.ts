import * as z from 'zod'

export const AccessDeniedSchema = z.object({
  message: z
    .string()
    .meta({ examples: ['Unauthorized'] })
    .exactOptional(),
})

export type AccessDeniedSchema = z.infer<typeof AccessDeniedSchema>

export const ForbiddenSchema = z.object({
  message: z
    .string()
    .meta({ examples: ['Screenshot API is supported only in our premium plans. Please upgrade.'] })
    .exactOptional(),
})

export type ForbiddenSchema = z.infer<typeof ForbiddenSchema>

export const Android70Schema = z.object({
  devices: z
    .array(z.string())
    .meta({
      examples: [
        [
          'galaxy j7 max',
          'galaxy s8',
          'galaxy s8+',
          'galaxy tab s3 9.3',
          'huawei honor 6x',
          'nexus 5x',
          'nexus 6p',
          'oppo r9',
        ],
      ],
    })
    .exactOptional(),
})

export type Android70Schema = z.infer<typeof Android70Schema>

export const Android90Schema = z.object({
  devices: z
    .array(z.string())
    .meta({ examples: [['galaxy s9 plus']] })
    .exactOptional(),
})

export type Android90Schema = z.infer<typeof Android90Schema>

export const BrowsersSchema = z.object({
  chrome: z
    .array(z.string())
    .meta({ examples: [['76', '75']] })
    .exactOptional(),
  firefox: z
    .array(z.string())
    .meta({ examples: [['67', '66']] })
    .exactOptional(),
  opera: z
    .array(z.string())
    .meta({ examples: [['55', '54']] })
    .exactOptional(),
})

export type BrowsersSchema = z.infer<typeof BrowsersSchema>

export const Ios120Schema = z.object({
  devices: z
    .array(z.string())
    .meta({ examples: [['iphone xr', 'iphone xs', 'iphone xs max']] })
    .exactOptional(),
})

export type Ios120Schema = z.infer<typeof Ios120Schema>

export const LocationsSchema = z.object({
  locations: z
    .array(
      z.object({
        code: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['United States'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type LocationsSchema = z.infer<typeof LocationsSchema>

export const OsBrowsersSchema = z.object({
  'macos mojave': BrowsersSchema.exactOptional(),
  'windows 10': BrowsersSchema.exactOptional(),
})

export type OsBrowsersSchema = z.infer<typeof OsBrowsersSchema>

export const OsDevicesSchema = z.object({
  'android 7.0': Android70Schema.exactOptional(),
  'ios 12.0': Ios120Schema.exactOptional(),
})

export type OsDevicesSchema = z.infer<typeof OsDevicesSchema>

export const ProfilesSchema = z.object({
  profiles: z
    .array(
      z.object({
        name: z
          .string()
          .meta({ examples: ['lambda-login'] })
          .exactOptional(),
        profile_config: z
          .object({
            credentials: z
              .object({
                password: z
                  .string()
                  .meta({ examples: ['password'] })
                  .exactOptional(),
                username: z
                  .string()
                  .meta({ examples: ['name'] })
                  .exactOptional(),
              })
              .exactOptional(),
            locators: z
              .object({
                password: z
                  .object({
                    type: z
                      .string()
                      .meta({ examples: ['name'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['password'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                submit: z
                  .object({
                    type: z
                      .string()
                      .meta({ examples: ['css'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['button.btn-lg'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                username: z
                  .object({
                    type: z
                      .string()
                      .meta({ examples: ['name'] })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ examples: ['email'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            login_url: z
              .string()
              .meta({ examples: ['https://accounts.lambdatest.com/login'] })
              .exactOptional(),
            profile_name: z
              .string()
              .meta({ examples: ['lambda-login'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type ProfilesSchema = z.infer<typeof ProfilesSchema>

export const ResListSchema = z.array(z.string()).meta({ examples: [['1024x768', '1280x1024']] })

export type ResListSchema = z.infer<typeof ResListSchema>

export const ResolutionsSchema = z.object({
  mac_res: ResListSchema.exactOptional(),
  win_res: ResListSchema.exactOptional(),
})

export type ResolutionsSchema = z.infer<typeof ResolutionsSchema>

export const ScreenshotTypeSchema = z.object({
  activity_id: z
    .string()
    .meta({ examples: ['ACT100968331562237283340194'] })
    .exactOptional(),
  browser: z
    .string()
    .meta({ examples: ['chrome'] })
    .exactOptional(),
  browser_version: z
    .string()
    .meta({ examples: ['76'] })
    .exactOptional(),
  os: z
    .string()
    .meta({ examples: ['windows 10'] })
    .exactOptional(),
  resolution: z
    .string()
    .meta({ examples: ['1024x768'] })
    .exactOptional(),
  screenshot_url: z
    .string()
    .meta({
      examples: [
        'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
      ],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ examples: ['completed'] })
    .exactOptional(),
  thumbnail_url: z
    .string()
    .meta({
      examples: [
        'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
      ],
    })
    .exactOptional(),
})

export type ScreenshotTypeSchema = z.infer<typeof ScreenshotTypeSchema>

export const ScreenshotTestResponseSchema = z.object({
  callback_url: z
    .string()
    .meta({ examples: ['https://www.example.com'] })
    .exactOptional(),
  defer_time: z
    .number()
    .meta({ examples: [5] })
    .exactOptional(),
  screenshots: z.array(ScreenshotTypeSchema).exactOptional(),
  test_id: z
    .string()
    .meta({ examples: ['TES100968331562237283314836'] })
    .exactOptional(),
  test_status: z
    .string()
    .meta({ examples: ['completed'] })
    .exactOptional(),
  url: z
    .string()
    .meta({ examples: ['https://www.lambdatest.com'] })
    .exactOptional(),
})

export type ScreenshotTestResponseSchema = z.infer<typeof ScreenshotTestResponseSchema>

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetailsSchema = z.infer<typeof ScreenshotDetailsSchema>

export const ScreenshotNotFoundSchema = z.object({
  message: z
    .string()
    .meta({ examples: ['No data found'] })
    .exactOptional(),
  reason: z
    .string()
    .meta({ examples: ['test_id is invalid'] })
    .exactOptional(),
})

export type ScreenshotNotFoundSchema = z.infer<typeof ScreenshotNotFoundSchema>

export const ScreenshotPayloadSchema = z.object({
  callback_url: z
    .string()
    .meta({ examples: ['https://www.example.com'] })
    .exactOptional(),
  configs: z
    .object({
      'macos mojave': BrowsersSchema.exactOptional(),
      'windows 10': BrowsersSchema.exactOptional(),
    })
    .exactOptional(),
  defer_time: z
    .number()
    .meta({ examples: [5] })
    .exactOptional(),
  email: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  mac_res: z
    .string()
    .meta({ examples: ['1024x768'] })
    .exactOptional(),
  password: z
    .string()
    .meta({ examples: ['password'] })
    .exactOptional(),
  tunnel: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  tunnel_identifier: z
    .string()
    .meta({ examples: ['tunnel'] })
    .exactOptional(),
  url: z
    .string()
    .meta({ examples: ['https://www.lambdatest.com'] })
    .exactOptional(),
  username: z
    .string()
    .meta({ examples: ['admin'] })
    .exactOptional(),
  win_res: z
    .string()
    .meta({ examples: ['1366X768'] })
    .exactOptional(),
})

export type ScreenshotPayloadSchema = z.infer<typeof ScreenshotPayloadSchema>

export const StartScreenshotBadRequestSchema = z.object({
  message: z
    .string()
    .meta({
      examples: [
        "The os, browser, browser_version combination is either unsupported or doesn't exist. Please try again with a different combination.",
      ],
    })
    .exactOptional(),
})

export type StartScreenshotBadRequestSchema = z.infer<typeof StartScreenshotBadRequestSchema>

export const StartScreenshotSuccessSchema = z.object({
  test_id: z
    .string()
    .meta({ examples: ['TES100968331562243938913767'] })
    .exactOptional(),
})

export type StartScreenshotSuccessSchema = z.infer<typeof StartScreenshotSuccessSchema>

export const StopScreenshotNotFoundSchema = z.object({
  message: z
    .string()
    .meta({ examples: ['No active Screenshot test found for this test_id'] })
    .exactOptional(),
})

export type StopScreenshotNotFoundSchema = z.infer<typeof StopScreenshotNotFoundSchema>

export const StopScreenshotSuccessSchema = z.object({
  message: z
    .string()
    .meta({ examples: ['Test stopped successfully'] })
    .exactOptional(),
})

export type StopScreenshotSuccessSchema = z.infer<typeof StopScreenshotSuccessSchema>

export const ZippedScreenshotsSuccessSchema = z.object({
  url: z
    .string()
    .meta({
      examples: [
        'https://s3-screenshots.s3.amazonaws.com/screenshots/TES1009632231568637527345629.zip',
      ],
    })
    .exactOptional(),
})

export type ZippedScreenshotsSuccessSchema = z.infer<typeof ZippedScreenshotsSuccessSchema>
