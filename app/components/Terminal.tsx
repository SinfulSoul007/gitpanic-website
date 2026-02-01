'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

interface OutputLine {
  type: 'input' | 'output' | 'success' | 'error' | 'dim' | 'cyan' | 'yellow' | 'empty' | 'spinner' | 'bold' | 'tree' | 'box-start' | 'box-line' | 'box-end';
  content: string;
}

const INITIAL_OUTPUT: OutputLine[] = [];

// GitPanic CLI demo responses
const DEMO_RESPONSES: Record<string, OutputLine[]> = {
  'gitpanic': [
    { type: 'cyan', content: '◆  Git Panic - What went wrong?' },
    { type: 'empty', content: '' },
    { type: 'bold', content: '── Commit Operations ──' },
    { type: 'cyan', content: '  ❯ Undo Last Commit(s)          git reset --soft/mixed/hard HEAD~N' },
    { type: 'output', content: '    Fix Commit Message           git commit --amend -m "..."' },
    { type: 'output', content: '    Add Files to Last Commit     git add && git commit --amend' },
    { type: 'output', content: '    Squash Commits               git reset --soft && git commit' },
    { type: 'empty', content: '' },
    { type: 'bold', content: '── Branch Operations ──' },
    { type: 'output', content: '    Recover Deleted Branch       git reflog && git checkout -b' },
    { type: 'output', content: '    Fix Detached HEAD            git checkout -b <new-branch>' },
    { type: 'output', content: '    Move Commits to New Branch  git cherry-pick && git reset' },
    { type: 'empty', content: '' },
    { type: 'bold', content: '── Staging Operations ──' },
    { type: 'output', content: '    Unstage Files                git reset HEAD <file>' },
    { type: 'output', content: '    Discard Local Changes        git checkout -- <file>' },
    { type: 'output', content: '    Clean Untracked Files        git clean -fd' },
    { type: 'empty', content: '' },
    { type: 'bold', content: '── Recovery Operations ──' },
    { type: 'output', content: '    Recover File from History    git checkout <commit> -- <file>' },
    { type: 'output', content: '    Stash Operations             git stash push/pop/apply' },
    { type: 'output', content: '    Abort Operation              git merge/rebase --abort' },
  ],
  'gitpanic undo': [
    { type: 'cyan', content: '◆  Undo Last Commit(s)' },
    { type: 'empty', content: '' },
    { type: 'output', content: '📋 Recent commits:' },
    { type: 'empty', content: '' },
    { type: 'output', content: '1. abc1234 Add new feature (John)' },
    { type: 'output', content: '2. def5678 Fix bug (John)' },
    { type: 'output', content: '3. ghi9012 Initial commit (John)' },
    { type: 'empty', content: '' },
    { type: 'spinner', content: '◐  Analyzing repository state...' },
    { type: 'success', content: '✓  Found 3 commits' },
    { type: 'empty', content: '' },
    { type: 'output', content: '? How many commits do you want to undo? 1' },
    { type: 'output', content: '? How do you want to handle the changes?' },
    { type: 'cyan', content: '  ❯ Keep changes staged (soft reset)' },
    { type: 'output', content: '    Keep changes unstaged (mixed reset)' },
    { type: 'output', content: '    Discard all changes (hard reset)' },
    { type: 'empty', content: '' },
    { type: 'spinner', content: '◐  Undoing commit...' },
    { type: 'success', content: '✓  Undid 1 commit(s) with soft reset' },
    { type: 'empty', content: '' },
    { type: 'box-start', content: '' },
    { type: 'box-line', content: '✓ Success! Changes are still staged.' },
    { type: 'box-line', content: '  Run: git commit -m "your message" to recommit' },
    { type: 'box-end', content: '' },
  ],
  'gitpanic fix-message': [
    { type: 'cyan', content: '◆  Fix Commit Message' },
    { type: 'empty', content: '' },
    { type: 'output', content: 'Current commit message:' },
    { type: 'dim', content: '  "Add new feature"' },
    { type: 'empty', content: '' },
    { type: 'spinner', content: '◐  Checking if commit has been pushed...' },
    { type: 'success', content: '✓  Commit is local only' },
    { type: 'empty', content: '' },
    { type: 'output', content: '? Enter new commit message: "Add authentication feature"' },
    { type: 'empty', content: '' },
    { type: 'spinner', content: '◐  Updating commit message...' },
    { type: 'success', content: '✓  Commit message updated' },
    { type: 'empty', content: '' },
    { type: 'box-start', content: '' },
    { type: 'box-line', content: '✓ Commit message fixed!' },
    { type: 'box-line', content: '  git commit --amend -m "Add authentication feature"' },
    { type: 'box-end', content: '' },
  ],
  'gitpanic recover-branch': [
    { type: 'cyan', content: '◆  Recover Deleted Branch' },
    { type: 'empty', content: '' },
    { type: 'spinner', content: '◐  Searching reflog for deleted branches...' },
    { type: 'success', content: '✓  Found 2 deleted branches' },
    { type: 'empty', content: '' },
    { type: 'output', content: '📋 Deleted branches:' },
    { type: 'empty', content: '' },
    { type: 'cyan', content: '  1. feature/auth (deleted 2 hours ago)' },
    { type: 'output', content: '     Last commit: abc1234 "Add login form"' },
    { type: 'output', content: '' },
    { type: 'output', content: '  2. feature/dashboard (deleted 1 day ago)' },
    { type: 'output', content: '     Last commit: def5678 "Add dashboard UI"' },
    { type: 'empty', content: '' },
    { type: 'output', content: '? Which branch do you want to recover? feature/auth' },
    { type: 'empty', content: '' },
    { type: 'spinner', content: '◐  Recovering branch...' },
    { type: 'success', content: '✓  Branch "feature/auth" recovered' },
    { type: 'empty', content: '' },
    { type: 'box-start', content: '' },
    { type: 'box-line', content: '✓ Branch recovered!' },
    { type: 'box-line', content: '  git checkout -b feature/auth abc1234' },
    { type: 'box-end', content: '' },
  ],
  'gitpanic status': [
    { type: 'box-start', content: '' },
    { type: 'box-line', content: 'Git Panic · Repository Status' },
    { type: 'box-end', content: '' },
    { type: 'empty', content: '' },
    { type: 'bold', content: 'Current State:' },
    { type: 'empty', content: '' },
    { type: 'output', content: '  Branch: main' },
    { type: 'output', content: '  Commits ahead: 0' },
    { type: 'output', content: '  Commits behind: 0' },
    { type: 'empty', content: '' },
    { type: 'bold', content: 'Staging Area:' },
    { type: 'empty', content: '' },
    { type: 'output', content: '  Staged files: 2' },
    { type: 'yellow', content: '    M  src/components/Button.tsx' },
    { type: 'yellow', content: '    M  src/components/Input.tsx' },
    { type: 'empty', content: '' },
    { type: 'bold', content: 'Issues Detected:' },
    { type: 'empty', content: '' },
    { type: 'success', content: '  ✓ No issues found' },
    { type: 'empty', content: '' },
    { type: 'dim', content: '  Run: gitpanic undo    - Undo commits' },
    { type: 'dim', content: '  Run: gitpanic history - View action history' },
  ],
  'help': [
    { type: 'box-start', content: '' },
    { type: 'box-line', content: 'Git Panic CLI v0.1.0' },
    { type: 'box-end', content: '' },
    { type: 'empty', content: '' },
    { type: 'bold', content: 'Quick Commands:' },
    { type: 'output', content: '  gitpanic              Open interactive menu' },
    { type: 'output', content: '  gitpanic undo         Undo last commit(s)' },
    { type: 'output', content: '  gitpanic fix-message Fix commit message' },
    { type: 'output', content: '  gitpanic status      Show repo status' },
    { type: 'empty', content: '' },
    { type: 'bold', content: 'Installation:' },
    { type: 'output', content: '  npm install -g gitpanic-cli' },
    { type: 'output', content: '  brew install gitpanic' },
  ],
};

interface TerminalProps {
  autoPlay?: boolean;
  command?: string;
  static?: boolean;
  playOnScroll?: boolean;
  title?: string;
}

export default function Terminal({ 
  autoPlay = false, 
  command, 
  static: isStatic = false, 
  playOnScroll = true,
  title = 'gitpanic'
}: TerminalProps) {
  const [lines, setLines] = useState<OutputLine[]>(INITIAL_OUTPUT);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: 520, height: 380 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState(0);
  const [activeSpinnerIdx, setActiveSpinnerIdx] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const hiddenSpanRef = useRef<HTMLSpanElement>(null);
  const promptRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    if (hiddenSpanRef.current && promptRef.current) {
      hiddenSpanRef.current.textContent = input || '';
      const promptElement = promptRef.current;
      const promptWidth = promptElement.offsetWidth;
      const promptStyle = window.getComputedStyle(promptElement);
      const marginRight = parseFloat(promptStyle.marginRight) || 0;
      setCursorPosition(promptWidth + marginRight + hiddenSpanRef.current.offsetWidth);
    }
  }, [input]);

  useEffect(() => {
    if (!playOnScroll || hasPlayed || autoPlay) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayed) {
          setHasPlayed(true);
          if (command) {
            setTimeout(() => executeCommand(command), 500);
          }
        }
      },
      { threshold: 0.3 }
    );

    if (windowRef.current) {
      observer.observe(windowRef.current);
    }

    return () => observer.disconnect();
  }, [playOnScroll, hasPlayed, command, autoPlay]);

  useEffect(() => {
    if (autoPlay && !hasPlayed) {
      setHasPlayed(true);
      const runDemo = async () => {
        await new Promise(r => setTimeout(r, 1500));
        await executeCommand('gitpanic');
        await new Promise(r => setTimeout(r, 2000));
        await executeCommand('gitpanic undo');
        await new Promise(r => setTimeout(r, 1500));
        await executeCommand('gitpanic status');
      };
      runDemo();
    }
  }, [autoPlay, hasPlayed]);

  useEffect(() => {
    if (command && !autoPlay && !playOnScroll) {
      const runCommand = async () => {
        await new Promise(r => setTimeout(r, 800));
        await executeCommand(command);
      };
      runCommand();
    }
  }, [command, autoPlay, playOnScroll]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (isStatic) return;
    if ((e.target as HTMLElement).closest('.terminal-titlebar')) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  }, [position, isStatic]);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent) => {
    if (isStatic) return;
    e.stopPropagation();
    setIsResizing(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  }, [isStatic]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const container = windowRef.current?.parentElement;
        if (container) {
          const containerRect = container.getBoundingClientRect();
          const padding = 20;
          const newX = e.clientX - dragStart.x;
          const newY = e.clientY - dragStart.y;
          const minX = -(containerRect.width / 2) + (size.width / 2) + padding;
          const maxX = (containerRect.width / 2) - (size.width / 2) + padding;
          const minY = -(containerRect.height / 2) + (size.height / 2) + padding;
          const maxY = (containerRect.height / 2) - (size.height / 2) + padding;
          setPosition({
            x: Math.max(minX, Math.min(maxX, newX)),
            y: Math.max(minY, Math.min(maxY, newY)),
          });
        }
      }
      if (isResizing) {
        const container = windowRef.current?.parentElement;
        if (container) {
          const containerRect = container.getBoundingClientRect();
          const deltaX = e.clientX - dragStart.x;
          const deltaY = e.clientY - dragStart.y;
          const maxWidth = Math.min(800, containerRect.width - 40);
          const maxHeight = Math.min(600, containerRect.height - 40);
          setSize(prev => ({
            width: Math.max(380, Math.min(maxWidth, prev.width + deltaX)),
            height: Math.max(280, Math.min(maxHeight, prev.height + deltaY)),
          }));
          setDragStart({ x: e.clientX, y: e.clientY });
        }
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart, size]);

  const executeCommand = async (cmd: string) => {
    setIsTyping(true);
    setLines(prev => [...prev, { type: 'input', content: cmd }]);

    const normalizedCmd = cmd.toLowerCase().trim();
    const response = DEMO_RESPONSES[normalizedCmd] || [
      { type: 'error', content: `Command not found: ${cmd}` },
      { type: 'dim', content: 'Type "help" for available commands' },
    ];

    for (let i = 0; i < response.length; i++) {
      const line = response[i];
      const isSpinner = line.type === 'spinner';
      const delay = isSpinner ? 400 : 40;

      if (isSpinner) {
        const currentIdx = lines.length + i + 1;
        setActiveSpinnerIdx(currentIdx);
        setLines(prev => [...prev, line]);
        await new Promise(r => setTimeout(r, delay));
        setActiveSpinnerIdx(null);
      } else {
        await new Promise(r => setTimeout(r, delay));
        setLines(prev => [...prev, line]);
      }
    }

    setIsTyping(false);
  };

  const handleCommand = async (cmd: string) => {
    if (cmd.toLowerCase() === 'clear') {
      setLines(INITIAL_OUTPUT);
      setInput('');
      return;
    }
    await executeCommand(cmd);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim() && !isTyping) {
      handleCommand(input);
    }
  };

  const renderLines = () => {
    const result: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.type === 'box-start') {
        const boxLines: string[] = [];
        i++;

        while (i < lines.length && lines[i].type === 'box-line') {
          boxLines.push(lines[i].content);
          i++;
        }

        if (i < lines.length && lines[i].type === 'box-end') {
          i++;
        }

        result.push(
          <div key={`box-${i}`} className="terminal-box">
            {boxLines.map((content, idx) => (
              <div key={idx} className="terminal-box-line">
                {content || '\u00A0'}
              </div>
            ))}
          </div>
        );
      } else {
        result.push(renderLine(line, i));
        i++;
      }
    }

    return result;
  };

  const renderLine = (line: OutputLine, idx: number) => {
    const isActiveSpinner = activeSpinnerIdx === idx;

    switch (line.type) {
      case 'input':
        return (
          <div key={idx} className="terminal-line">
            <span className="terminal-prompt">
              <span className="prompt-symbol">❯</span>
            </span>
            <span className="terminal-input-text">{line.content}</span>
          </div>
        );
      case 'success':
        return <div key={idx} className="terminal-line terminal-success">{line.content}</div>;
      case 'error':
        return <div key={idx} className="terminal-line terminal-error">{line.content}</div>;
      case 'cyan':
        return <div key={idx} className="terminal-line terminal-cyan">{line.content}</div>;
      case 'yellow':
        return <div key={idx} className="terminal-line terminal-yellow">{line.content}</div>;
      case 'bold':
        return <div key={idx} className="terminal-line terminal-bold">{line.content}</div>;
      case 'dim':
        return <div key={idx} className="terminal-line terminal-dim">{line.content}</div>;
      case 'tree':
        return <div key={idx} className="terminal-line terminal-tree">{line.content}</div>;
      case 'spinner':
        return (
          <div key={idx} className={`terminal-line terminal-spinner ${isActiveSpinner ? 'active' : ''}`}>
            {isActiveSpinner ? line.content : line.content.replace('◐', '✓')}
          </div>
        );
      case 'empty':
        return <div key={idx} className="terminal-line terminal-empty">&nbsp;</div>;
      default:
        return <div key={idx} className="terminal-line">{line.content}</div>;
    }
  };

  return (
    <div
      ref={windowRef}
      className={`terminal-window ${isDragging ? 'dragging' : ''} ${isStatic ? 'static' : ''}`}
      style={isStatic ? {} : {
        width: size.width,
        height: size.height,
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
      onClick={() => inputRef.current?.focus()}
      onMouseDown={handleMouseDown}
    >
      <div className="terminal-titlebar">
        <div className="terminal-buttons">
          <span className="terminal-btn close"></span>
          <span className="terminal-btn minimize"></span>
          <span className="terminal-btn maximize"></span>
        </div>
        <span className="terminal-title">{title}</span>
        <div className="terminal-spacer"></div>
      </div>
      <div className="terminal-body" ref={terminalRef}>
        {renderLines()}
        <div className="terminal-line terminal-input-line">
          <span className="terminal-prompt" ref={promptRef}>
            <span className="prompt-symbol">❯</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            className="terminal-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isTyping}
            spellCheck={false}
            autoComplete="off"
            placeholder={isTyping ? '' : 'try: gitpanic undo'}
          />
          <span
            className={`terminal-cursor ${isTyping ? 'hidden' : ''}`}
            style={{ left: `${cursorPosition}px` }}
          ></span>
          <span ref={hiddenSpanRef} className="terminal-hidden-measure"></span>
        </div>
      </div>
      {!isStatic && (
        <div
          className="terminal-resize-handle"
          onMouseDown={handleResizeMouseDown}
        />
      )}
    </div>
  );
}
