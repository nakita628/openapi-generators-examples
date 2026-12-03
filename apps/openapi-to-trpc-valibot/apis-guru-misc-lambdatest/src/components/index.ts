import * as v from 'valibot'

export const AccessDeniedSchema = v.partial(
  v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })) }),
)

export type AccessDeniedSchema = v.InferOutput<typeof AccessDeniedSchema>

export const ForbiddenSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.metadata({
        examples: ['Screenshot API is supported only in our premium plans. Please upgrade.'],
      }),
    ),
  }),
)

export type ForbiddenSchema = v.InferOutput<typeof ForbiddenSchema>

export const Android70Schema = v.partial(
  v.object({
    devices: v.pipe(
      v.array(v.string()),
      v.metadata({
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
      }),
    ),
  }),
)

export type Android70Schema = v.InferOutput<typeof Android70Schema>

export const Android90Schema = v.partial(
  v.object({
    devices: v.pipe(v.array(v.string()), v.metadata({ examples: [['galaxy s9 plus']] })),
  }),
)

export type Android90Schema = v.InferOutput<typeof Android90Schema>

export const BrowsersSchema = v.partial(
  v.object({
    chrome: v.pipe(v.array(v.string()), v.metadata({ examples: [['76', '75']] })),
    firefox: v.pipe(v.array(v.string()), v.metadata({ examples: [['67', '66']] })),
    opera: v.pipe(v.array(v.string()), v.metadata({ examples: [['55', '54']] })),
  }),
)

export type BrowsersSchema = v.InferOutput<typeof BrowsersSchema>

export const Ios120Schema = v.partial(
  v.object({
    devices: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['iphone xr', 'iphone xs', 'iphone xs max']] }),
    ),
  }),
)

export type Ios120Schema = v.InferOutput<typeof Ios120Schema>

export const LocationsSchema = v.partial(
  v.object({
    locations: v.array(
      v.partial(
        v.object({
          code: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['United States'] })),
        }),
      ),
    ),
  }),
)

export type LocationsSchema = v.InferOutput<typeof LocationsSchema>

export const OsBrowsersSchema = v.partial(
  v.object({ 'macos mojave': BrowsersSchema, 'windows 10': BrowsersSchema }),
)

export type OsBrowsersSchema = v.InferOutput<typeof OsBrowsersSchema>

export const OsDevicesSchema = v.partial(
  v.object({ 'android 7.0': Android70Schema, 'ios 12.0': Ios120Schema }),
)

export type OsDevicesSchema = v.InferOutput<typeof OsDevicesSchema>

export const ProfilesSchema = v.partial(
  v.object({
    profiles: v.array(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['lambda-login'] })),
          profile_config: v.partial(
            v.object({
              credentials: v.partial(
                v.object({
                  password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
                  username: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                }),
              ),
              locators: v.partial(
                v.object({
                  password: v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
                    }),
                  ),
                  submit: v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['css'] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['button.btn-lg'] })),
                    }),
                  ),
                  username: v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['email'] })),
                    }),
                  ),
                }),
              ),
              login_url: v.pipe(
                v.string(),
                v.metadata({ examples: ['https://accounts.lambdatest.com/login'] }),
              ),
              profile_name: v.pipe(v.string(), v.metadata({ examples: ['lambda-login'] })),
            }),
          ),
        }),
      ),
    ),
  }),
)

export type ProfilesSchema = v.InferOutput<typeof ProfilesSchema>

export const ResListSchema = v.pipe(
  v.array(v.string()),
  v.metadata({ examples: [['1024x768', '1280x1024']] }),
)

export type ResListSchema = v.InferOutput<typeof ResListSchema>

export const ResolutionsSchema = v.partial(
  v.object({ mac_res: ResListSchema, win_res: ResListSchema }),
)

export type ResolutionsSchema = v.InferOutput<typeof ResolutionsSchema>

export const ScreenshotTypeSchema = v.partial(
  v.object({
    activity_id: v.pipe(v.string(), v.metadata({ examples: ['ACT100968331562237283340194'] })),
    browser: v.pipe(v.string(), v.metadata({ examples: ['chrome'] })),
    browser_version: v.pipe(v.string(), v.metadata({ examples: ['76'] })),
    os: v.pipe(v.string(), v.metadata({ examples: ['windows 10'] })),
    resolution: v.pipe(v.string(), v.metadata({ examples: ['1024x768'] })),
    screenshot_url: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
        ],
      }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['completed'] })),
    thumbnail_url: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'https://s3.amazonaws.com/s3-screenshots/prod/ACT100968331562237283340194/screenshot/win-cr-76.0.png',
        ],
      }),
    ),
  }),
)

export type ScreenshotTypeSchema = v.InferOutput<typeof ScreenshotTypeSchema>

export const ScreenshotTestResponseSchema = v.partial(
  v.object({
    callback_url: v.pipe(v.string(), v.metadata({ examples: ['https://www.example.com'] })),
    defer_time: v.pipe(v.number(), v.metadata({ examples: [5] })),
    screenshots: v.array(ScreenshotTypeSchema),
    test_id: v.pipe(v.string(), v.metadata({ examples: ['TES100968331562237283314836'] })),
    test_status: v.pipe(v.string(), v.metadata({ examples: ['completed'] })),
    url: v.pipe(v.string(), v.metadata({ examples: ['https://www.lambdatest.com'] })),
  }),
)

export type ScreenshotTestResponseSchema = v.InferOutput<typeof ScreenshotTestResponseSchema>

export const ScreenshotDetailsSchema = ScreenshotTestResponseSchema

export type ScreenshotDetailsSchema = v.InferOutput<typeof ScreenshotDetailsSchema>

export const ScreenshotNotFoundSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.metadata({ examples: ['No data found'] })),
    reason: v.pipe(v.string(), v.metadata({ examples: ['test_id is invalid'] })),
  }),
)

export type ScreenshotNotFoundSchema = v.InferOutput<typeof ScreenshotNotFoundSchema>

export const ScreenshotPayloadSchema = v.partial(
  v.object({
    callback_url: v.pipe(v.string(), v.metadata({ examples: ['https://www.example.com'] })),
    configs: v.partial(v.object({ 'macos mojave': BrowsersSchema, 'windows 10': BrowsersSchema })),
    defer_time: v.pipe(v.number(), v.metadata({ examples: [5] })),
    email: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    mac_res: v.pipe(v.string(), v.metadata({ examples: ['1024x768'] })),
    password: v.pipe(v.string(), v.metadata({ examples: ['password'] })),
    tunnel: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    tunnel_identifier: v.pipe(v.string(), v.metadata({ examples: ['tunnel'] })),
    url: v.pipe(v.string(), v.metadata({ examples: ['https://www.lambdatest.com'] })),
    username: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
    win_res: v.pipe(v.string(), v.metadata({ examples: ['1366X768'] })),
  }),
)

export type ScreenshotPayloadSchema = v.InferOutput<typeof ScreenshotPayloadSchema>

export const StartScreenshotBadRequestSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          "The os, browser, browser_version combination is either unsupported or doesn't exist. Please try again with a different combination.",
        ],
      }),
    ),
  }),
)

export type StartScreenshotBadRequestSchema = v.InferOutput<typeof StartScreenshotBadRequestSchema>

export const StartScreenshotSuccessSchema = v.partial(
  v.object({
    test_id: v.pipe(v.string(), v.metadata({ examples: ['TES100968331562243938913767'] })),
  }),
)

export type StartScreenshotSuccessSchema = v.InferOutput<typeof StartScreenshotSuccessSchema>

export const StopScreenshotNotFoundSchema = v.partial(
  v.object({
    message: v.pipe(
      v.string(),
      v.metadata({ examples: ['No active Screenshot test found for this test_id'] }),
    ),
  }),
)

export type StopScreenshotNotFoundSchema = v.InferOutput<typeof StopScreenshotNotFoundSchema>

export const StopScreenshotSuccessSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.metadata({ examples: ['Test stopped successfully'] })),
  }),
)

export type StopScreenshotSuccessSchema = v.InferOutput<typeof StopScreenshotSuccessSchema>

export const ZippedScreenshotsSuccessSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'https://s3-screenshots.s3.amazonaws.com/screenshots/TES1009632231568637527345629.zip',
        ],
      }),
    ),
  }),
)

export type ZippedScreenshotsSuccessSchema = v.InferOutput<typeof ZippedScreenshotsSuccessSchema>
