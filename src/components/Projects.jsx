import { Play, X } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { useState } from 'react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [playingVideos, setPlayingVideos] = useState(new Set())

  const getEmbedUrl = (url) => {
    if (!url) return null
    
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/)?.[1]
      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : null
    }
    if (url.includes('medal.tv')) {
      const clipId = url.match(/clips\/([^?]+)/)?.[1]
      return clipId ? `https://medal.tv/clip/${clipId}/embed` : null
    }
    return url
  }

  const openProjectDetails = (project) => {
    setSelectedProject(project)
    setPlayingVideos(new Set())
  }

  const closeModal = () => {
    setSelectedProject(null)
    setPlayingVideos(new Set())
  }

  const toggleVideo = (index) => {
    setPlayingVideos(prev => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  return (
    <section id="projects" className="py-20 bg-muted/30 grid-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my development work and solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-card border border-border/50 rounded-lg overflow-hidden group cursor-pointer h-full terminal-border island-glow card-hover opacity-0 animate-slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-red-500/10 text-red-400 text-sm rounded-full border border-red-500/30 hover:bg-red-500/20 hover:shadow-md hover:shadow-red-500/30 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => openProjectDetails(project)}
                  className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/50 terminal-border flex items-center justify-center gap-2"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 overflow-y-auto animate-fade-in"
          onClick={closeModal}
        >
          <div 
            className="relative w-full max-w-4xl bg-card rounded-2xl overflow-hidden terminal-border island-glow my-8 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-red-500/50"
            >
              <X size={20} />
            </button>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">{selectedProject.title}</h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover rounded-lg border border-border/50"
                  />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Description</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{selectedProject.description}</p>
                  </div>
                  
                  {selectedProject.features && selectedProject.features.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                        <span className="text-red-400">📋</span> Key Features
                      </h3>
                      <ul className="space-y-1.5">
                        {selectedProject.features.map((feature, i) => (
                          <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                            <span className="text-red-400 mt-0.5">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <span className="text-red-400">⚡</span> Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-red-500/10 text-red-400 text-sm rounded-lg border border-red-500/30 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {selectedProject.videos && selectedProject.videos.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <span className="text-red-400">▶</span> Video Showcase
                  </h3>
                  
                  <div className="space-y-3">
                    {selectedProject.videos.map((video, index) => {
                      const isPlaying = playingVideos.has(index)
                      return (
                        <div key={index} className="bg-muted/30 rounded-lg p-3 border border-border/50">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-sm">{video.title || `Video ${index + 1}`}</h4>
                            <button
                              onClick={() => toggleVideo(index)}
                              className={`px-3 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 text-xs ${
                                isPlaying 
                                  ? 'bg-muted text-muted-foreground hover:bg-muted/70' 
                                  : 'bg-red-600 hover:bg-red-700 text-white'
                              }`}
                            >
                              {isPlaying ? (
                                <>
                                  <X size={12} />
                                  Close
                                </>
                              ) : (
                                <>
                                  <Play size={12} />
                                  Play
                                </>
                              )}
                            </button>
                          </div>
                          {isPlaying && (
                            <div className="relative w-full mt-3" style={{ paddingBottom: '56.25%' }}>
                              <iframe
                                key={`video-${index}`}
                                src={getEmbedUrl(video.url)}
                                className="absolute inset-0 w-full h-full rounded-lg"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                title={video.title || selectedProject.title}
                              />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
