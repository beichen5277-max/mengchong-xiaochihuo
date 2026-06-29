# Chinese First Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn TypingZoo into a first-pass Chinese-localized typing game while preserving the existing QWERTY typing logic.

**Architecture:** Make scoped text/content edits in the existing React components and lesson data. Keep the app single-language Chinese for now, hide Myanmar-oriented entry points from the main home screen, and replace game word pools with child-friendly English/pinyin tokens that still work with the current per-key matching logic.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS, Vitest.

---

### Task 1: Localize Static UI Text

**Files:**
- Modify: `src/features/profile/ProfileScreen.tsx`
- Modify: `src/features/lesson/HomeScreen.tsx`
- Modify: `src/features/lesson/LessonScreen.tsx`
- Modify: `src/features/game/GameScreen.tsx`
- Modify: `src/features/game/ShooterGame.tsx`
- Modify: `src/components/AvatarPicker.tsx`
- Modify: `src/components/CelebrationOverlay.tsx`
- Modify: `src/components/KeyboardDisplay.tsx`
- Modify: `src/components/ScoreDisplay.tsx`
- Modify: `src/components/TypingArea.tsx`

- [ ] **Step 1: Read all target files**

Run: `Get-Content -LiteralPath <file>` for each file listed above.
Expected: Identify visible strings such as labels, buttons, headings, empty states, aria labels, and result text.

- [ ] **Step 2: Replace visible English text with Chinese**

Use natural child-friendly Chinese:
- `Typing Zoo` -> `打字乐园`
- `WPM` -> `速度`
- `Accuracy` -> `准确率`
- `Great job!` -> `太棒了！`
- `Continue` -> `继续`
- `Lesson complete` -> `课程完成`
- `Choose your avatar` -> `选择头像`
- `Text to type` -> `要输入的内容`

- [ ] **Step 3: Keep code identifiers unchanged**

Do not rename route paths, type names, storage keys, or lesson IDs in this task.
Expected: No migration needed for existing localStorage data.

### Task 2: Simplify Home Into Chinese QWERTY/Pinyin Practice

**Files:**
- Modify: `src/features/lesson/HomeScreen.tsx`
- Modify: `src/lib/keyboards/en-qwerty.ts`

- [ ] **Step 1: Change keyboard display name**

Set English layout name to `英文键盘 / 拼音键盘`.
Expected: Existing keyboard mapping remains QWERTY.

- [ ] **Step 2: Hide Myanmar lesson/game promotion from main UI**

Keep the Myanmar route/data in code but remove or de-emphasize visible Myanmar selection controls from the home screen.
Expected: A child lands on one simple Chinese home page focused on QWERTY practice.

### Task 3: Localize Lesson Metadata And Practice Content

**Files:**
- Modify: `src/lib/lessons/en-lessons.ts`

- [ ] **Step 1: Translate lesson titles and descriptions**

Use labels such as:
- `基础键位`
- `左手练习`
- `右手练习`
- `常用字母`
- `拼音小练习`

- [ ] **Step 2: Replace later word steps with child-friendly tokens**

Use lowercase ASCII only so the current typing engine still works:
- English words: `cat`, `dog`, `sun`, `moon`, `book`, `pen`, `tree`, `star`
- Pinyin tokens: `wo`, `ni`, `hao`, `xue`, `xi`, `yu`, `wen`, `shu`, `jia`

- [ ] **Step 3: Preserve lesson IDs and highlighted key codes**

Do not rename `en-*` lesson IDs or change `highlightKeys` unless the step text requires a key that is not highlighted.

### Task 4: Localize Game Word Pools

**Files:**
- Modify: `src/features/game/GameScreen.tsx`
- Modify: `src/features/game/ShooterGame.tsx`

- [ ] **Step 1: Replace game tokens**

Use easy lowercase words/pinyin tokens compatible with direct keyboard input:
`cat`, `dog`, `sun`, `book`, `pen`, `red`, `blue`, `wo`, `ni`, `hao`, `xue`, `xi`, `shu`, `yu`.

- [ ] **Step 2: Translate game instructions and end states**

Use Chinese labels for start, score, timer, correct/wrong feedback, retry, and back buttons.

### Task 5: Verify Build And Smoke Test

**Files:**
- Test: existing TypeScript build
- Test: existing Vitest tests

- [ ] **Step 1: Run unit tests**

Run: `npm.cmd test`
Expected: Vitest passes existing storage/scoring/keyboard tests.

- [ ] **Step 2: Run production build**

Run: `npm.cmd run build`
Expected: TypeScript and Vite build complete successfully.

- [ ] **Step 3: Open local app**

Run or reuse: `npm.cmd run dev -- --host 127.0.0.1 --port 5173`
Expected: `http://127.0.0.1:5173` shows Chinese UI and the lesson/game flows still accept keyboard input.

---

## Self-Review

- Spec coverage: Covers UI Chinese localization, QWERTY-first simplification, lesson metadata/content, game word pools, and verification.
- Placeholder scan: No TBD/TODO placeholders remain.
- Type consistency: Plan keeps existing IDs, routes, and types unchanged to avoid storage and routing migrations.
