import { os } from '@orpc/server'
import {
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAFRegional20161128DeleteRegexPatternSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRegexPatternSet',
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes a <a>RegexPatternSet</a>. You can\'t delete a <code>RegexPatternSet</code> if it\'s still used in any <code>RegexMatchSet</code> or if the <code>RegexPatternSet</code> is not empty. </p>',
    successDescription: 'Success',
  })
  .input(DeleteRegexPatternSetRequestSchema)
  .output(DeleteRegexPatternSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
