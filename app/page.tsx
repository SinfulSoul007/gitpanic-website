import Terminal from "./components/Terminal";
import FeatureShowcase from "./components/FeatureShowcase";
import CopyButton from "./components/CopyButton";
import ThemeToggle from "./components/ThemeToggle";
import ThemeLogo from "./components/ThemeLogo";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="site-header">
        <div className="header-content">
          <a 
            href="/" 
            className="logo-link"
            aria-label="Git Panic Home"
          >
            <ThemeLogo className="header-logo" />
          </a>
          <a 
            href="https://github.com/SinfulSoul007/gitpanic" 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
            aria-label="View on GitHub"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </div>
      </header>

      <article className="website-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-logo-container">
                <ThemeLogo className="hero-logo" />
              </div>
              <h1 className="hero-title">Git Panic</h1>
              <p className="hero-subtitle">Big friendly buttons for common Git disasters</p>
              <p className="hero-description">
                Stop panicking. Start recovering. Git Panic makes Git recovery intuitive, safe, 
                and educational. Available as VS Code extension, CLI tool, and Homebrew formula.
              </p>
              <div className="hero-install">
                <div className="hero-code-block">
                  <code>npm install -g gitpanic-cli</code>
                  <CopyButton text="npm install -g gitpanic-cli" />
                </div>
              </div>
            </div>
          </div>
          <div className="hero-showcase" aria-hidden="true">
            <div className="showcase-container">
              <Terminal autoPlay title="gitpanic" />
            </div>
          </div>
        </section>

        {/* The Problem Section */}
        <section className="feature-showcase">
          <div className="feature-showcase-content">
            <div className="feature-text">
              <h2 className="feature-title">We've all been there</h2>
              <p className="feature-description">
                You committed to the wrong branch. You typo'd your commit message. 
                You accidentally deleted a branch. You're stuck in a merge conflict nightmare. 
                You're in "detached HEAD state" and have no idea what that means.
              </p>
              <p className="feature-description" style={{ marginTop: '16px' }}>
                Git is powerful, but its recovery commands are cryptic. When something goes wrong, 
                you end up frantically searching Stack Overflow while your work hangs in the balance.
              </p>
              <p className="feature-description" style={{ marginTop: '16px', fontWeight: 600 }}>
                Git Panic fixes this. Instead of memorizing arcane commands like <code>git reflog</code> 
                and <code>git reset --soft HEAD~1</code>, you get friendly buttons that explain what 
                they do and show you the Git commands being run.
              </p>
            </div>
            <div className="feature-showcase-terminal">
              <div className="showcase-container">
                <Terminal command="gitpanic" static title="gitpanic" />
              </div>
            </div>
          </div>
        </section>

        {/* VS Code Extension Showcase */}
        <FeatureShowcase
          title="VS Code Extension"
          description="The full-featured Git Panic experience right in your editor. Open the panic menu with a single click, see your repository status at a glance, and recover from Git disasters without leaving VS Code. Perfect for developers who live in their editor."
          command="gitpanic undo"
          terminalTitle="VS Code: Git Panic"
          link={{ text: "View on GitHub", href: "https://github.com/SinfulSoul007/gitpanic" }}
        />

        {/* CLI Showcase */}
        <FeatureShowcase
          title="Command Line Interface"
          description="Git Panic CLI brings the same power to your terminal. Run interactive commands, see your repository status, and recover from Git disasters from anywhere. Works great in CI/CD pipelines, remote servers, or when you prefer the command line."
          command="gitpanic recover-branch"
          reversed
          terminalTitle="gitpanic"
          link={{ text: "View CLI Documentation", href: "https://github.com/SinfulSoul007/gitpanic-cli" }}
        />

        {/* Homebrew Showcase */}
        <FeatureShowcase
          title="Homebrew Formula"
          description="Install Git Panic CLI the macOS/Linux way. One command to get started, automatic updates, and seamless integration with your system package manager. Perfect for developers who prefer Homebrew for their tooling."
          command="gitpanic status"
          terminalTitle="brew install gitpanic"
          link={{ text: "View Homebrew Formula", href: "https://github.com/SinfulSoul007/homebrew-gitpanic" }}
        />

        {/* Features Section */}
        <section className="install-section">
          <div className="section-header">
            <h2 className="section-title">16 Recovery Operations</h2>
            <p className="section-subtitle">Everything you need to fix common Git disasters</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <h3 className="feature-card-title">Commit Operations</h3>
              <ul className="feature-list">
                <li>Undo Last Commit(s)</li>
                <li>Fix Commit Message</li>
                <li>Add Files to Last Commit</li>
                <li>Squash Commits</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-card-title">Branch Operations</h3>
              <ul className="feature-list">
                <li>Move Commits to New Branch</li>
                <li>Recover Deleted Branch</li>
                <li>Fix Detached HEAD</li>
                <li>Force Push Recovery</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-card-title">Staging Operations</h3>
              <ul className="feature-list">
                <li>Unstage Files</li>
                <li>Discard Local Changes</li>
                <li>Clean Untracked Files</li>
              </ul>
            </div>
            
            <div className="feature-card">
              <h3 className="feature-card-title">Recovery Operations</h3>
              <ul className="feature-list">
                <li>Abort Merge/Rebase</li>
                <li>Recover File from History</li>
                <li>Stash Operations</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Safety Features */}
        <section className="feature-showcase reversed">
          <div className="feature-showcase-content">
            <div className="feature-text">
              <h2 className="feature-title">Built-in Safety</h2>
              <p className="feature-description">
                Every action is recorded with before/after states, allowing you to undo GitPanic operations. 
                Dangerous actions require explicit confirmation, and Git Panic warns you when modifying 
                commits that have been pushed.
              </p>
              <ul className="feature-list" style={{ marginTop: '24px' }}>
                <li>✓ Action History - Every operation is recorded</li>
                <li>✓ Undo GitPanic Actions - Made a mistake? Undo it!</li>
                <li>✓ Educational Tooltips - See the Git commands being run</li>
                <li>✓ Confirmation Dialogs - Dangerous actions require confirmation</li>
                <li>✓ Push Detection - Warns when modifying pushed commits</li>
              </ul>
            </div>
            <div className="feature-showcase-terminal">
              <div className="showcase-container">
                <Terminal command="gitpanic undo" static title="gitpanic" />
              </div>
            </div>
          </div>
        </section>

        {/* Installation Section */}
        <section className="install-section">
          <div className="section-header">
            <h2 className="section-title">Installation</h2>
            <p className="section-subtitle">Choose the method that works best for you</p>
          </div>
          
          <div className="install-methods">
            <div className="install-method">
              <span className="install-label">VS Code Extension</span>
              <div className="code-block">
                <code>1. Open VS Code</code>
              </div>
              <div className="code-block">
                <code>2. Press Ctrl+Shift+X (Cmd+Shift+X on Mac)</code>
              </div>
              <div className="code-block">
                <code>3. Search for "Git Panic"</code>
              </div>
              <div className="code-block">
                <code>4. Click Install</code>
                <CopyButton text="Install Git Panic from VS Code Marketplace" />
              </div>
            </div>
            
            <div className="install-method">
              <span className="install-label">npm (CLI)</span>
              <div className="code-block">
                <code>npm install -g gitpanic-cli</code>
                <CopyButton text="npm install -g gitpanic-cli" />
              </div>
              <p className="step-note">Requires Node.js 18+</p>
            </div>
            
            <div className="install-method">
              <span className="install-label">Homebrew</span>
              <div className="code-block">
                <code>brew tap SinfulSoul007/gitpanic</code>
                <CopyButton text="brew tap SinfulSoul007/gitpanic" />
              </div>
              <div className="code-block">
                <code>brew install gitpanic</code>
                <CopyButton text="brew install gitpanic" />
              </div>
              <p className="step-note">macOS and Linux</p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="how-section">
          <div className="how-content">
            <div className="how-text">
              <h2 className="section-title">How it works</h2>
              <p className="how-description">
                Git Panic uses the same Git commands you'd use manually - it just makes them accessible. 
                When you open the menu, Git Panic analyzes your repository state using commands like 
                <code>git status</code> and <code>git reflog</code>, then surfaces the most relevant actions.
              </p>
              <div className="how-diagram">
                <div className="diagram-item">
                  <span className="diagram-file">Repository State</span>
                  <span className="diagram-arrow">→</span>
                  <span className="diagram-link">Git Panic Analysis</span>
                </div>
                <div className="diagram-item">
                  <span className="diagram-file">User Action</span>
                  <span className="diagram-arrow">→</span>
                  <span className="diagram-link">Safety Checks</span>
                </div>
                <div className="diagram-item">
                  <span className="diagram-file">Git Commands</span>
                  <span className="diagram-arrow">→</span>
                  <span className="diagram-link">Action History</span>
                </div>
              </div>
              <p className="how-note">
                Every action records the before/after state, allowing you to undo GitPanic operations. 
                Actions are performed using the <code>simple-git</code> library, which wraps the actual Git commands.
              </p>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="comparison-section">
          <div className="section-header">
            <h2 className="section-title">Three Ways to Use Git Panic</h2>
            <p className="section-subtitle">Choose the interface that fits your workflow</p>
          </div>
          
          <div className="comparison-table-wrapper">
            <div className="comparison-table-container">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th className="feature-header">Feature</th>
                    <th className="tool-header highlight">VS Code Extension</th>
                    <th className="tool-header">CLI</th>
                    <th className="tool-header">Homebrew</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="feature-cell">All 16 recovery operations</td>
                    <td className="value-cell highlight"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                  </tr>
                  <tr>
                    <td className="feature-cell">Interactive prompts</td>
                    <td className="value-cell highlight"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                  </tr>
                  <tr>
                    <td className="feature-cell">Action history/undo</td>
                    <td className="value-cell highlight"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                  </tr>
                  <tr>
                    <td className="feature-cell">Diff preview</td>
                    <td className="value-cell highlight"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-no">✕</span></td>
                    <td className="value-cell"><span className="cell-icon cell-no">✕</span></td>
                  </tr>
                  <tr>
                    <td className="feature-cell">Status bar integration</td>
                    <td className="value-cell highlight"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-no">✕</span></td>
                    <td className="value-cell"><span className="cell-icon cell-no">✕</span></td>
                  </tr>
                  <tr>
                    <td className="feature-cell">Works in CI/CD</td>
                    <td className="value-cell highlight"><span className="cell-icon cell-no">✕</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                  </tr>
                  <tr>
                    <td className="feature-cell">System package manager</td>
                    <td className="value-cell highlight"><span className="cell-icon cell-no">✕</span></td>
                    <td className="value-cell"><span className="cell-icon cell-no">✕</span></td>
                    <td className="value-cell"><span className="cell-icon cell-yes">✓</span></td>
                  </tr>
                  <tr>
                    <td className="feature-cell">Installation</td>
                    <td className="value-cell highlight">VS Code Marketplace</td>
                    <td className="value-cell">npm</td>
                    <td className="value-cell">Homebrew</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo-container">
                <ThemeLogo className="footer-logo-img" />
                <span className="footer-logo">Git Panic</span>
              </div>
              <p className="footer-tagline">Big friendly buttons for common Git disasters</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Repositories</h4>
                <a href="https://github.com/SinfulSoul007/gitpanic" target="_blank" rel="noopener noreferrer">VS Code Extension</a>
                <a href="https://github.com/SinfulSoul007/gitpanic-cli" target="_blank" rel="noopener noreferrer">CLI</a>
                <a href="https://github.com/SinfulSoul007/homebrew-gitpanic" target="_blank" rel="noopener noreferrer">Homebrew</a>
              </div>
              <div className="footer-column">
                <h4>Resources</h4>
                <a href="https://github.com/SinfulSoul007/gitpanic#readme" target="_blank" rel="noopener noreferrer">Documentation</a>
                <a href="https://github.com/SinfulSoul007/gitpanic/issues" target="_blank" rel="noopener noreferrer">Issues</a>
                <a href="https://www.npmjs.com/package/gitpanic-cli" target="_blank" rel="noopener noreferrer">npm Package</a>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <a href="https://github.com/SinfulSoul007/gitpanic/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">License</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <ThemeToggle />
            <p className="footer-copyright">&copy; 2025 Git Panic. MIT License.</p>
          </div>
        </footer>
      </article>
    </>
  );
}
