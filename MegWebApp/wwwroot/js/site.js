const addProjectDescriptionTextarea = document.getElementById('add-project-description')
const addProjectDesrcriptionQuill = new Quill('#add-project-description-wysiwyg-editor', {
    modules: {
        syntax: true,
        toolbar: '#add-project-description-wysiwyg-toolbar'
    },
    theme: 'snow',
    placeholder: 'Type something'

});

addProjectDesrcriptionQuill.on('text-change', function () {
    addProjectDescriptionTextarea.value = addProjectDesrcriptionQuill.root.innerHTML
})


const editProjectDescriptionTextarea = document.getElementById('edit-project-description')
const editProjectDesrcriptionQuill = new Quill('#edit-project-description-wysiwyg-editor', {
    modules: {
        syntax: true,
        toolbar: '#edit-project-description-wysiwyg-toolbar'
    },
    theme: 'snow',
    placeholder: 'Type something'

});

editProjectDesrcriptionQuill.on('text-change', function () {
    editProjectDescriptionTextarea.value = editProjectDesrcriptionQuill.root.innerHTML
})
