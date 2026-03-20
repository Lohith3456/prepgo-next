'use server';
/**
 * @fileOverview A Genkit flow for generating personalized study plans for exams.
 *
 * - generatePersonalizedStudyPlan - A function that generates a personalized study plan.
 * - PersonalizedStudyPlanInput - The input type for the generatePersonalizedStudyPlan function.
 * - PersonalizedStudyPlanOutput - The return type for the generatePersonalizedStudyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedStudyPlanInputSchema = z.object({
  examType: z
    .string()
    .describe('The type of exam the user is preparing for (e.g., IELTS, PTE, TOEFL, GRE).'),
  currentSkillLevel: z
    .string()
    .describe(
      'The user\u0027s current skill level for the exam (e.g., Beginner, Intermediate, Advanced).'
    ),
  targetScore: z
    .number()
    .describe('The user\u0027s desired target score for the exam.'),
  availableStudyTime: z
    .string()
    .describe('The amount of time the user has available for study (e.g., "2 hours per day", "10 hours per week").'),
});
export type PersonalizedStudyPlanInput = z.infer<typeof PersonalizedStudyPlanInputSchema>;

const PersonalizedStudyPlanOutputSchema = z.object({
  title: z.string().describe('A title for the personalized study plan.'),
  introduction: z.string().describe('A motivational introduction to the study plan.'),
  planSummary: z
    .string()
    .describe(
      'A high-level summary of the overall study strategy and approach for the exam.'
    ),
  detailedPlan: z
    .string()
    .describe(
      'A detailed, week-by-week or day-by-day study plan, formatted using markdown. It should include specific tasks, focus areas, and suggested resources.'
    ),
  tips: z
    .array(z.string())
    .describe('An array of general study tips relevant to the exam and study plan.'),
  conclusion: z.string().describe('An encouraging conclusion to the study plan.'),
});
export type PersonalizedStudyPlanOutput = z.infer<typeof PersonalizedStudyPlanOutputSchema>;

export async function generatePersonalizedStudyPlan(
  input: PersonalizedStudyPlanInput
): Promise<PersonalizedStudyPlanOutput> {
  return personalizedStudyPlanFlow(input);
}

const personalizedStudyPlanPrompt = ai.definePrompt({
  name: 'personalizedStudyPlanPrompt',
  input: {schema: PersonalizedStudyPlanInputSchema},
  output: {schema: PersonalizedStudyPlanOutputSchema},
  prompt: `You are an expert education consultant and a master at creating personalized study plans for standardized tests.

Generate a comprehensive and personalized study plan for a student based on the following information:

Exam Type: {{{examType}}}
Current Skill Level: {{{currentSkillLevel}}}
Target Score: {{{targetScore}}}
Available Study Time: {{{availableStudyTime}}}

The study plan should be detailed, actionable, and encouraging. Focus on providing practical advice, specific tasks, and relevant study strategies.

Instructions for 'detailedPlan':
- Format it using Markdown (e.g., headings, bullet points, bold text).
- Break down the plan into manageable weekly or daily sections, depending on the available study time and exam complexity.
- For each section, suggest specific tasks (e.g., "Complete 2 Reading Comprehension passages", "Practice 5 essay topics", "Review Grammar rules for 1 hour").
- Include suggestions for resources (e.g., "Official IELTS Guide", "PTE Academic Practice Tests", "Online vocabulary builders").
- Emphasize areas that a student at '{{{currentSkillLevel}}}' might need to focus on to reach a '{{{targetScore}}}' for '{{{examType}}}'.
`,
});

const personalizedStudyPlanFlow = ai.defineFlow(
  {
    name: 'personalizedStudyPlanFlow',
    inputSchema: PersonalizedStudyPlanInputSchema,
    outputSchema: PersonalizedStudyPlanOutputSchema,
  },
  async input => {
    const {output} = await personalizedStudyPlanPrompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized study plan.');
    }
    return output;
  }
);
