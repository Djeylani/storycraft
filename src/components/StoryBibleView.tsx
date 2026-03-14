import { useStore } from '../store';
import { SynopsisView } from './StoryBible/SynopsisView';
import { CharactersView } from './StoryBible/CharactersView';
import { CreaturesView } from './StoryBible/CreaturesView';
import { WorldView } from './StoryBible/WorldView';
import { TimelineView } from './StoryBible/TimelineView';
import { RulesView } from './StoryBible/RulesView';
import { SecretsView } from './StoryBible/SecretsView';
import { ChaptersView } from './StoryBible/ChaptersView';

export const StoryBibleView = () => {
  const { activeBibleSection } = useStore();

  const renderContent = () => {
    switch (activeBibleSection) {
      case 'synopsis': return <SynopsisView />;
      case 'chapters': return <ChaptersView />;
      case 'characters': return <CharactersView />;
      case 'creatures': return <CreaturesView />;
      case 'world': return <WorldView />;
      case 'timeline': return <TimelineView />;
      case 'rules': return <RulesView />;
      case 'secrets': return <SecretsView />;
      default: return null;
    }
  };

  return (
    <div className="story-bible-container" style={{ height: 'calc(100vh - 180px)', overflow: 'hidden' }}>
      {renderContent()}
    </div>
  );
};
